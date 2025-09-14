import React from 'react'
import { useMyhook } from '../Context/Usercontext'

const User1 = () => {
  let {sname}=useMyhook()
  return (
    <>
    <h1>This is user1 component</h1>
    <p>student name is : {sname}</p>
    </>
  )
}

export default User1