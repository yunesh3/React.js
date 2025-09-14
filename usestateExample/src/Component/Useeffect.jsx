import React, { useEffect, useState } from 'react'

const Useeffect = () => {
    let [num,setnum]=useState(0)
    let [number,setnumber]=useState(1)
    let decrement=()=>{
        setnum(num-1)
    }

    useEffect(()=>{
        console.log("i am normal useEffect");  
    })
    useEffect(()=>{
        console.log('i will give output only one time');
        
    },[])
    useEffect(()=>{
        console.log('Hello i am useEffect with dependency');
        
    },[number])
  return (
    <div>
        <h1>Use Effect</h1>

        <h4>{num}</h4>
        <button onClick={()=>setnum(num+1)}>Add</button>
        <button onClick={decrement}>sub-1</button><br />
        <h4>{number}</h4>
        <button onClick={()=>setnumber(number*2)}>multiply by 2</button>
        
    </div>
  )
}

export default Useeffect

