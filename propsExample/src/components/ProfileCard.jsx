let ProfileCard=(props)=>{
    console.log(props);
    let {productName,price}=props
    
    return(
        <div className="card">
            <h1>Profile Card</h1>
            <p>product name is :{productName}</p>
            <p>price is :{price}</p>
        </div>
    )
}
export default ProfileCard