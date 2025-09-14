import React from 'react'
import { NavLink } from "react-router-dom"
import Login from './login'

const Home = () => {
  return (
    <div>
        <h1>home</h1>
    <ul>
      <NavLink to='/'><li>about</li></NavLink>
      <NavLink to='login'><li>login</li></NavLink>
      <NavLink to='/signup'><li>signup</li></NavLink>
    </ul>
    </div>
  )
}

export default Home