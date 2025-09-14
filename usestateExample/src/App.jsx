import React, { useState } from 'react'
import Usestate from './Component/Usestate'
import Useeffect from './Component/Useeffect'

let App=()=>{
  let [num,setNum]=useState(0)
  let [name,setName]=useState('')
  let [isking,setKing]=useState(true)
  let increment=(e)=>{
    setNum(num+1)
    // e.setNum(num+1)==0
  }
  let decrement=()=>{
    num===0?num=0:setNum-1
  }

  let changeName=()=>{
    setKing(!isking)
    setName(
      isking? "open":"close"
    )

  }
  return(
    <>
      <h2>{num}</h2>
      <button onClick={()=>increment()}>increase</button>
      <button onClick={decrement}>decrease</button>
      <button onClick={()=>(setNum(num+2))}>increment</button>
      <button onClick={()=>(setNum(num-2))}>decrement</button>

      <h3>shop is :{name}</h3>
      <button onClick={(changeName)}>Change</button>

      <Usestate/>
      <Useeffect/>
    </>
  )
}
export default App


