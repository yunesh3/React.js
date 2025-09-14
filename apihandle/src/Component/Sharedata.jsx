import React, { useState, useEffect } from 'react'
import Handleadata from './Handleadata'


const Sharedata = () => {
    let [data,setData]=useState([])
    let getdata=async()=>{
        let api= await fetch("https://fakestoreapi.com/products")
        let res= await api.json()
        setData(res)
    }
    useEffect(()=>{
        getdata()
    },[])
  return (
    <>
        {data.map((e,i)=>{
            return(
                <Handleadata id={e.id} title={e.title.slice(0,21)} prices={e.price} img={e.image}/>
            )
        })}
    </>
  )
}

export default Sharedata