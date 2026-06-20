import React from 'react'
import "../styles/Model.css"
const Model = ({movie,closeModel}) => {
  return (
    <div className='movie-overlay' key={movie.id} onClick={closeModel}>
        <div className='movie-content' onClick={(e)=>{e.stopPropagation()}}>
            <button className='model-close-button' onClick={closeModel}>X</button>
            <img src={movie.poster} />
            <div className='movie-info'>
                <h1>
                    {movie.title} {movie.year}
                </h1>
                <p>Rating : {movie.rating}</p>
                <p>Overview : {movie.overview}</p>
                <button className='model-action-button'>Watch Trailer</button>
            </div>
        </div>

    </div>
  )
}

export default Model