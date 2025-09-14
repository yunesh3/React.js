import React from 'react'
import { useLocation } from 'react-router-dom'


const MovieDetails = () => {
    const { state } = useLocation()
    const { movie } = state || {}
    if (!movie) return <p>no Details</p>
    return (
        <div>
            <h1>{movie.title}</h1>
            <p>Year: {movie.year}</p>
            <p>Director: {movie.director}</p>
        </div>
    )
}

export default MovieDetails