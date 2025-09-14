import React, { useActionState, useEffect, useState } from 'react'

const Useeffect = () => {
  let[num,setNum] = useState(0)
  useEffect(()=>{
    console.log('number');
    
  },[num])
  let decrease=()=>{
    setNum(num-1)
  }
  return (
    <>
    <div className="outereffect">
        <h2>This is the UseEffect</h2>
        <div className="middleeffect">
          <h5>{num}</h5>
          <button onClick={()=>setNum(num+1)}>increment</button>
          <button onClick={decrease}>decrement</button>
        </div>
    </div>
        
    </>
  )
}

export default Useeffect