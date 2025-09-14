import React, { useRef, useState } from 'react'
import himalaya from './image/himalaya.jpg'

const Useref = () => {
    let num=useRef(0)
    let [number,setNumber]=useState(0)
    let increase=()=>{
        num.current=num.current+1
        setNumber(number+1)
        console.log(num.current);
        
        }
  return (
    <>
        <div className="outerref">
          <h1>This is the Useref</h1>
          <div className="middle">
            <img src={himalaya} alt="" />
            <button onClick={increase}>💓<span>{num.current}</span></button>
            <h4>Liked</h4>
            
          </div>
            
        </div>
        

    </>
  )
}

export default Useref