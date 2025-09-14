import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import MovieList from './Component/MovieList'
import MovieDetails from './Component/MovieDetails'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<MovieList/>}></Route>
        <Route path='/details' element={<MovieDetails/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App