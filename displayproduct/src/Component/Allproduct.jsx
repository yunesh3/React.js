import React, { useEffect, useState } from 'react'

const Allproduct = () => {
    let [data,setData]=useState([])
    let getData=async()=>{
        let res= await fetch("https://fakestoreapi.com/products")
        let products=await res.json()
        setData(products)
    }
    
    useEffect(()=>{
        getData()
    },[])
  return (
    <>
    <div className="main">
            {data.map((e)=>{
                return (
                    <div className="card">
                        <img src={e.image} alt="" />
                        <h4>Title :{e.title.slice(0,21)}</h4>
                        <h4>price :{e.price}</h4>
                        <h4>rating :{e.rating.rate}</h4>
                    </div>
            )
            
            })}
        </div>
    </>
  )
}

export default Allproduct