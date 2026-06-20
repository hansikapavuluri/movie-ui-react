import React from 'react'
import "../styles/Header.css"

const Header = ({searchterm,setSearchterm,sortYear,setSortYear,darkMode,setDarkMode}) => {
  return (
    <header className='header-section'>
        <div className='logo'>
            <h1>MovieCoders</h1>
        </div>
        <div className='header-controls'>
            <input type="text" placeholder="Search Movies..." className='searchtab' value={searchterm} onChange={(e)=>{setSearchterm(e.target.value)}}/>
            <select className='dropdown-menu' value = {sortYear || ""} onChange={(e)=>setSortYear(e.target.value)}>
                <option value="">Sort by year</option>
                <option value='asc'>Ascending</option>
                <option value='desc'>Descending</option>
            </select>
            <label>
                <input type="checkbox" checked={darkMode} onClick={()=>{setDarkMode(!darkMode)}}/>
                DarkMode
            </label>
        </div>
    </header>
  )
}

export default Header