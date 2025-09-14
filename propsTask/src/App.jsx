import Box from "./component/box"
import Nav from "./component/Navbar"

let App=()=>{
  return(
    <div>
      <Nav/>
      <div className="title">
        <h1>Welcome to react page</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, veniam!</p>
      </div>
      <div className="box3">
        <Box name={"Mobile"} image={"itachi.jpg"}/>
        <Box name={"Laptop"} image={"itachi.jpg"}/>
        <Box name={"PS5"} image={"itachi.jpg"}/>
      </div>
      <footer>
        <h3>we love react😍</h3>
      </footer>
    </div>
  )
}
export default App


