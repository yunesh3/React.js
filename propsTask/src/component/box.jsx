let Box=(props)=>{
    return(
        <div className="box1">
            <img src={props.image} alt="" />
            <h3>product name : {props.name}

            </h3>
        </div>
    
    )
}
export default Box