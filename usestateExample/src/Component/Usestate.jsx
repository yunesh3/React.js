import React, { useState } from 'react'

const Usestate = () => {
    let [start100,setNumber]=useState(100)
  return (
    <div>
        <h1>number is :{start100}</h1>
        <button onClick={()=>setNumber(start100+100)}>click to double</button>
        <button onClick={()=>setNumber(start100===100?start100:start100-100)}>decrement</button>


        
    </div>
  )
}

export default Usestate