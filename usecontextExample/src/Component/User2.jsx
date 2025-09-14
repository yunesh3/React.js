import React from 'react'
import { useMyhook } from '../Context/Usercontext'

const User2 = () => {
    let {phno}= useMyhook()
  return (
    <>
        <h1>This is my component 2</h1>
        <p>Student phone number is :{phno}</p>
    </>
  )
}

export default User2