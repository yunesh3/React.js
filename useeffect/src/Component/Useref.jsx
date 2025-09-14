import React, { use, useRef, useState } from 'react'

const Useref = () => {
  let num1=0
  let num = useRef(0)
  let [count,setCount]=useState(0)
  let headingRef=useRef()
  let vdoRef=useRef()
  
  let changeColor=()=>{
    headingRef.current.style.color='red'
  }

  let start=()=>{
    vdoRef.current.play()
  }
  let stop=()=>{
    vdoRef.current.pause()
  }
  let increase=()=>{
    num1=num1+0
    setCount(count+1)

    num.current=num.current+1
    // console.log(num1,num.current);

    console.log(num.current)
  }
  return (
    <div>
        <h2>my first component</h2>
        {/* <h3>{num1}</h3>
        <h3>{num.current}</h3> */}

        <h2 ref={headingRef}> number is : {num.current}</h2>
        <button onClick={increase}>count</button>
        <button onClick={changeColor}>change</button>

        <video src="https://www.w3schools.com/html/mov_bbb.mp4" ref={vdoRef}></video>
        <button onClick={start}>start</button>
        <button onClick={stop}>paused</button>

        
    </div>
  )
}

export default Useref