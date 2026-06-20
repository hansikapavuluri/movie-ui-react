import React from 'react'
import "./App.css"
import mockMovies from "./Data/Data.js"
import {useState,useEffect} from "react"
import "./components/MovieCard.jsx"
import MovieCard from './components/MovieCard.jsx'
import Model from "./components/Model.jsx"
import Header from "./components/Header.jsx"

const MOVIES_INITIAL = 20;
const MOVIES_PER_COUNT = 10;



const App = () => {
 
  const [movies,setMovies] = useState([]);
   const [modelMovie,setModelMovie] = useState(null);
  const [visibleMovies,setVisibleMovies]= useState(MOVIES_INITIAL);
   const [searchterm,setSearchterm] = useState("");
  const [filtereditems,setFiltereditems] = useState("");
  const [sortYear,setSortYear]  = useState(null);
  const [darkMode,setDarkMode] = useState(false);


  useEffect(()=>{
    setMovies(mockMovies);
  },[]);
 
  const handleClick = ()=>{
    setVisibleMovies((initial)=>initial+MOVIES_PER_COUNT);
  }

  const filtered=movies.filter((movie)=>movie.title.toLowerCase().includes(searchterm.toLowerCase()));

  if(sortYear === "asc"){
    filtered.sort((a,b)=>a.year-b.year);
  }
  else if(sortYear === "desc"){
    filtered.sort((a,b)=>b.year-a.year);
  }



  const displayMovies = filtered.slice(0,visibleMovies);

 

  return (
    <div className={darkMode? "app dark":"app"}>
       <Header searchterm = {searchterm} 
       setSearchterm = {setSearchterm}
       sortYear = {sortYear}
       setSortYear = {setSortYear}
       darkMode={darkMode}
       setDarkMode = {setDarkMode}/>
      <div className='movies-list'>
        {
        displayMovies.map((movie)=><MovieCard movie={movie} modelmovie={setModelMovie} />)
        }
      </div>
      {
        (visibleMovies<movies.length) && <div className='load-more'>
          <button className='load-more-button' onClick={handleClick}>Show More</button>
        </div>
      }
      {
        modelMovie && <Model movie={modelMovie} closeModel = {()=>setModelMovie(null)}/>
      }
    </div>
  )
}

export default App