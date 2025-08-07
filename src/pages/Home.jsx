import React, { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import MovieCard from '../components/MovieCard'
import axios from 'axios'
import { apiKey, base_url } from '../dataApi'



function Home() {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);

    const onSearch = (query) => {
        setSearchQuery(query)
    }
    const getMovieBySearch = async () => {
        try {
            const response = await axios.get(`${base_url}?apikey=${apiKey}&s=${searchQuery}`);
            setMovies(response.data.Search || []);
        } catch (error) {
            console.error("API'den veri alınamadı:", error);
            setMovies([]);
        }
    };

    useEffect(() => {
        if (searchQuery) getMovieBySearch()

    }, [searchQuery])


    return (
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
            <SearchBar onSearch={onSearch} />
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
            }}>
                {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                ))}
            </div>
        </div>
    )
}

export default Home