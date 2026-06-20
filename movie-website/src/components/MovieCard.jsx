import React from 'react'
import "../styles/MovieCard.css"

const MovieCard = ({movie,modelmovie}) => {
  return (
    <div className='card' key={movie.id} onClick={()=>modelmovie(movie)}>
        <img src={movie.poster}/>
        <h1>{movie.title}</h1>
        <p>{movie.rating}</p>
    </div>
  )
}

export default MovieCard