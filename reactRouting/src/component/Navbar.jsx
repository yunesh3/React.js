import { NavLink } from "react-router-dom"
const Navbar=()=>{
    return(
        <>
        <div className="navbar">
        <ul>
            <NavLink to="/"><li>Home</li></NavLink>
            <NavLink to="/contact"><li>Contact</li></NavLink>
            <NavLink to="/about"><li>About</li></NavLink>
        </ul>
        </div>
        </>
    )
}
export default Navbar