import React from 'react'
import '../css/MovieCard.css'
import { useNavigate } from 'react-router-dom';

function MovieCard({ movie }) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/moviedetail/${movie.imdbID}`);
    }

    return (
        <>
            <div className="movie-card">
                <div onClick={handleClick}>

                    <img className="movie-poster" src={movie.Poster} alt={`${movie.Title} Poster`} />
                </div>
                <div className="movie-info">
                    <div className="movie-title">{movie.Title}</div>
                    <div className="movie-year">{movie.Year}</div>
                </div>
            </div>


        </>

    )
}

export default MovieCard