import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from './Components/Navbar'
import Props from './Components/Props'
import Condition from './Components/Condition'
import List from './Components/List'
import Useeffect from './Components/Useeffect'
import Useref from './Components/Useref'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='props' element={<Props/>}></Route>
      <Route path='condition' element={<Condition/>}></Route>
      <Route path='list' element={<List/>}></Route>
      <Route path='useeffect' element={<Useeffect/>}></Route>
      <Route path='useref' element={<Useref/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App