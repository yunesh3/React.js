import React, { useEffect, useState } from 'react'
let Weather=()=>{
    let [search, setSearch]=useState("chennai")
    let [cityData, setCityData] = useState(null)

    const getData = async()=>{
            let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=f3cfe25e91f9f9b50f15cfd7bf751aef&units=metric`)
            let data = await res.json()
            setCityData(data.main)
            console.log(cityData);
            

    } 
    useEffect(()=>{
        getData()
    },[])
    
    return(
        <>

            {/* https://api.openweathermap.org/data/2.5/weather?q=Chennai&appid=82bb359f8e9c98d146e3d18a41c0907d */}
            {/* 82bb359f8e9c98d146e3d18a41c0907d */}
            <div className="wouter">
                <div className="wmiddle">

                    
                        <input type="text" placeholder='search' onChange={(e)=>{setSearch(e.target.value)}}/>
                        <button onClick={getData}>Search</button>
                        <h3>{search}</h3>
            
                        {!cityData ? 'data not found' :
                        <div className="info">
                            <h3>{cityData.temp}&deg;c</h3>
                        <p>Min {cityData.temp_min}&deg; c | Max {cityData.temp_max}&deg; c</p>
                        </div>
                        }
                        
                         
                        

                </div>
            </div>
        </>
    )
}
export default Weather