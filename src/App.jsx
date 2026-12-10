import React, { useState } from 'react'
import './App.css'
import mockMovies from './Data/mockMovies'
import MovieCard from './Components/MoviesCard'
import MovieModal from './Components/MovieModal'
import Header from './Components/Header'


const MOVIES_INITIAL=20

const MOVIES_PER_LOAD=10

const App = () => {

  const [visibleCount,setVisibleCount]=useState(MOVIES_INITIAL)

  const[modalMovie,setModalMovie]=useState(null)

  const [searchTerm,setSearchTerm]=useState("");

  const [sortYear,setSortYear]=useState(null)

  const[darkMode,setDarkMode]=useState(false)

 

              
  const handleSearch = (value) => {
    setSearchTerm(value)
    setVisibleCount(MOVIES_INITIAL)
  }

  const handleMoreMovies=()=>{
    setVisibleCount((prev)=>prev+MOVIES_PER_LOAD)
  }

  const filterMovie =mockMovies.filter((movie)=>movie.title.toLowerCase().includes(searchTerm.trim().toLowerCase()))

  if(sortYear === 'asc'){
    filterMovie.sort((a,b) =>a .year - b.year)
  }
  else if(sortYear === "desc")
    filterMovie.sort((a,b) => b.year - a.year)

  const displayedMovies =filterMovie.slice(0,visibleCount);

   
  return (
    <div className={darkMode?"app dark":"app"}>
      <Header searchTerm={searchTerm} setSearchTerm={handleSearch} sortYear={sortYear} setSortYear={setSortYear}
      darkMode={darkMode} setDarkMode={setDarkMode}/>
      {filterMovie.length === 0 && <p role="status">No movies found.</p>}
      <div className='movies-list'>
        {
          displayedMovies.map((movie)=>(
            <MovieCard key={movie.id} movie={movie} openModal={setModalMovie}/>
          ))
        }
      </div>
      {
        visibleCount < filterMovie.length && (
        <div className='load-more-container'>
        <button className='load-more-btn' onClick={handleMoreMovies}>Show More</button>
      </div>
        )
      }

      {
        modalMovie && <MovieModal movie={modalMovie} closeModal={()=>setModalMovie(null)}/>
      }
    </div>
  )
}

export default App