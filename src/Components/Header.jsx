import React from 'react'
import './Styles/Header.css'

const Header = ({searchTerm,setSearchTerm,sortYear,setSortYear,darkMode,setDarkMode}) => {
  return (<header>
    <div className='logo'>
        <h1>Movie Explorer</h1>
    </div>
    <div className='header-controls'>
            <input type="search" aria-label="Search movies" placeholder='Search Movies.........'
            value={searchTerm} 
            onChange={(e)=>setSearchTerm(e.target.value)}
            />

            <select 
            aria-label="Sort by year"
            value={sortYear ?? ""}
            onChange={(e)=>setSortYear(e.target.value)}
            >
                <option value="">Sort by Year</option>
                <option value="asc">Year Ascending</option>
                <option value="desc">Year Descending</option>
            </select>
            <label>
                <input type='checkbox' 
                checked={darkMode} 
                onChange={(e)=>setDarkMode(e.target.checked)}/>
                Dark Mode
            </label>
        </div>
  </header>)
}

export default Header
