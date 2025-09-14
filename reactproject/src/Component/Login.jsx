import React, { useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Login = () => {
  
  
  return (
    <>
    <div className="outer">
        <div className="left">
        <h1>facebook</h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis necessitatibus a hic ad repellendus obcaecati?</p>
        </div>

        <div className="right">
            <form action="">
                <input type="text" placeholder="Username" />
                <input type="password" placeholder='password'/>
                <button type='submit'>Log in</button>
          
                <a href="#">Forgetten password?</a>
        
                <NavLink to='/signup'><button id='btn2'>Create new account</button></NavLink>

                
            </form>

        </div>
    </div>
    
    </>
  )
}

export default Login