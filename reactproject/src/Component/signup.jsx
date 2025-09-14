import React from 'react'
import { NavLink } from 'react-router-dom'

const Signup = () => {
  return (
    <>
        <div className="outer">
        <div className="left">
        <h1>facebook</h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis necessitatibus a hic ad repellendus obcaecati?</p>
        </div>

        <div className="signright">
            <form action="" id='formsign'>
                <input type="text" placeholder="Username" />
                <input type="phno" placeholder='Phone number' />
                <input type="password" placeholder='password'/>
                <button type='submit'>Sign up</button>
          
                <p>Already have account <NavLink to='/login'>Login</NavLink></p>
                
            </form>

        </div>
    </div>

    </>
  )
}

export default Signup