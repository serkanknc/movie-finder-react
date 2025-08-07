import React, { useState } from 'react'

function SearchBar({ onSearch }) {
    const [query, setQuery] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault()
        onSearch(query);

    }


    return (
        <form onSubmit={handleSubmit}>
            <div className="search-container">
                <input value={query} onChange={(e) => setQuery(e.target.value)} type="text" className="search-input" id="searchInput" placeholder="Film ara…" />
                <button type='submit' className="search-button" id="searchButton">
                    🔍
                </button>
            </div>
        </form>
    )
}

export default SearchBar