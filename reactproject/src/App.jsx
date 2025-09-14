import Home from "./Component/Home"
import Login from "./Component/login"
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Signup from "./Component/signup"


let App=()=>{

  return(
    <>
    <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='login' element={<Login/>}></Route>
            <Route path='/signup' element={<Signup/>}></Route>
          </Routes>
        </BrowserRouter>
    </>
    
  )
}
export default App