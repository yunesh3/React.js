import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
        <nav>
            <NavLink to='props'><li>Props</li></NavLink>
            <NavLink to='condition'><li>Condition</li></NavLink>
            <NavLink to='list'><li>List and Key</li></NavLink>
            <NavLink><li>Form</li></NavLink>
            <NavLink><li>Usestate</li></NavLink>
            <NavLink to='useeffect'><li>Useeffect</li></NavLink>
            <NavLink to='useref'><li>UseRef</li></NavLink>
        </nav>
    </>
  )
}

export default Navbar