import React from 'react'
import Cards from './Cards'
import laptop from './image/laptop.jpg'
import tv from './image/tv.jpg'
import mobile from './image/mobile.jpg'
import printer from './image/printer.jpg'
import ps5 from './image/ps5.jpg'
import smartWatch from './image/smartWatch.jpg'
import digitalClock from './image/digitalClock.jpg'
import airPods from './image/airPods.jpg'


const Props = () => {
  return (
    <>
    <div className="body"></div>
    <h1 id='headprops'>Props Component</h1>
    <div className="outer">
      <Cards ProductName={"laptop"} Price={20000} Image={laptop}/>
      <Cards ProductName={"TV"} Price={15000} Image={tv}/>
      <Cards ProductName={"mobile"} Price={10000} Image={mobile}/>
      <Cards ProductName={"printer"} Price={9000} Image={printer}/>
      <Cards ProductName={"PS5"} Price={8000} Image={ps5}/>
      <Cards ProductName={"Smart Watch"} Price={7000} Image={smartWatch}/>
      <Cards ProductName={"Digital Clock"} Price={6000} Image={digitalClock}/>
      <Cards ProductName={"Airpods"} Price={5000} Image={airPods}/>
    </div>
    
    </>
  )
}

export default Props