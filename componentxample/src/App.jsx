import About from "./component/About"
import Home from "./component/Home"
import Navbar from "./component/Navbar"

let App=()=>{
  return(
    <div>
      <h1>i am react</h1>
      <hr />
      <Home/>
      <hr />
      <About/>
      <hr />
      <Navbar/>
    </div>
  )
}
export default App