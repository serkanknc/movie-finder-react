import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { apiKey, base_url } from '../dataApi'
import axios from 'axios'
import '../css/MovieDetail.css'

function MovieDetail() {
    const [movie, setMovie] = useState("");

    const navigate = useNavigate();

    const { id } = useParams();
    // console.log(id)

    const getMovieDetail = async () => {
        const response = await axios.get(`${base_url}/?i=${id}&apikey=${apiKey}`)
        setMovie(response.data)
        // console.log(response.data)

    }
    useEffect(() => {
        getMovieDetail();
        console.log(movie)
    }, [])

    return (
        <div className="movie-detail-container">
            <button className="back-button" onClick={() => navigate('/')}>
                🔙 Home
            </button>
            <img className="movie-detail-poster" src={movie.Poster} alt={`${movie.Title} Poster`} />

            <div className="movie-detail-info">
                <h1>{movie.Title} ({movie.Year})</h1>
                <p><strong>IMDb Puanı:</strong> ⭐ {movie.imdbRating} ({movie.imdbVotes})</p>
                <p><strong>Yönetmen:</strong> {movie.Director}</p>
                <p><strong>Oyuncular:</strong> {movie.Actors}</p>
                <p><strong>Tür:</strong> {movie.Genre}</p>
                <p><strong>Süre:</strong> {movie.Runtime}</p>
                <p><strong>Vizyon Tarihi:</strong> {movie.Released}</p>
                <p><strong>Dil:</strong> {movie.Language}</p>
                <p><strong>Yaş Sınırı:</strong> {movie.Rated}</p>
                <p><strong>Box Office:</strong> {movie.BoxOffice}</p>
                <p><strong>Metascore:</strong> {movie.Metascore}</p>
                <p className="plot"><strong>Konu:</strong> {movie.Plot}</p>
            </div>
        </div>
    )
}

export default MovieDetail