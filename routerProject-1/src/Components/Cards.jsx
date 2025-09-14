import React from 'react'

const Cards = (props) => {
    let {ProductName,Price,Image} = props
  return (
    <>
    <div className="cards">
      <img src={Image} alt="image" />
      <p><strong>Product name is :</strong>{ProductName}</p>
      <p><strong>Price :</strong>{Price}</p>
    </div>
  
    
    </>
  )
}

export default Cards