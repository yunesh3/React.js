import React from 'react'

const List = () => {
  let lst=['YAMAHA','BAJAJ','PULSAR','BMW']
  return (
    <>
        <h4>This is List</h4>
        <div className="list">
          <ol>
            {
              lst.map((e,i)=>{
                return(
                  <li key={i}>{e}</li>
                )
              })
            }
          </ol>
        </div>
        
        
    </>
  )
}

export default List