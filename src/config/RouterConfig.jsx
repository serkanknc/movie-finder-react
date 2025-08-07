import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home"
import MovieDetail from "../pages/MovieDetail"

function RouterConfig() {
    return (
        <>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/moviedetail/:id' element={<MovieDetail />} />
            </Routes>
        </>
    )
}

export default RouterConfig