let Handleadata=(props)=>{
    return(
        <>
            <div className="card">
                {/* <img src={props.img} alt="image"/> */}
                <img src={props.img} alt="" />
                <p><strong>Title :</strong>{props.title}</p>
                <p><strong>Price :</strong>{props.prices}</p>
                {/* <p><strong>Rating :</strong>{props.rating}</p> */}

            </div>
        </>
    )
}
export default Handleadata