const ListComponent=()=>{
    let subjects=['SQL','WEB_TECH','PYTHON','DJANGO','REACT']
    let product=[
        {
            id:1,
            productName:'laptop',
            price:1000
        },
        {
            id:2,
            productName:'Mobile',
            price:2000
        },
        {
            id:3,
            productName:'PC',
            price:5000
        }
    ]
    return(
        <>
            <h1>list and key in react</h1>
            
            {
            //     <ol>
            //     {
            //         subjects.map((ele,index)=>{
            //             return(
            //                 <li key={index}>{ele}</li>
            //             )
                        
                        
            //         })
            //     }
            // </ol>
    
            <ul>
                <div className="product"> 
                {
                    product.map((ele)=>{
                        return(
                            <div className="box" key={ele.id}>
                                <h5>The product name is :{ele.productName}</h5>
                                <h5>The price is :{ele.price}</h5>
                            </div>
                        )
                        
                    })
                }
                </div>
            </ul>
            
            
            }
            
        </>
    )
}
export default ListComponent