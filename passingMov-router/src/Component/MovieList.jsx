import React from 'react'
import { useNavigate } from 'react-router-dom'


const MovieList = () => {
    const navigate=useNavigate()
    const movies = [
        { id: 1, title: "Inception", year: 2010, director: "Nolan" },
        { id: 2, title: "Interstellar", year: 2014, director: "Nolan" },
        { id: 3, title: "The Matrix", year: 1999, director: "Wachowskis" },
    ]
    const viewDetails=(movie)=>{
        navigate('/details',{state:{movie}})
    }
  return (
    <div>
        <h2>Movie List</h2>
            {movies.map((movie) => (
                <div key={movie.id}>
                    <h3>{movie.title}</h3>
                    <button onClick={() => viewDetails(movie)}>View Details</button>
                </div>
            ))}
    </div>
  )
}

export default MovieList