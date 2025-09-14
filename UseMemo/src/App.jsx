import React, { useState } from 'react'
import { useMemo } from 'react'

const App = () => {
  let [num,setNum] = useState(0)
  let [count, setCount] = useState(0)
  let multiply=(num)=>{
    for(let i=0;i<1000000000;i++){

    }
    console.log('i am executing');
    
    return num * 2
  }
  let square=multiply(num)
  let res = useMemo(()=>{
    return multiply(num)
  },[count])
 


  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>increment</button>
      <input type="number" placeholder="enter the number" onChange={(e)=>{setNum(e.target.value)}} />
      <h2>Result is : {res}</h2>
    </div>
  )
}

export default App