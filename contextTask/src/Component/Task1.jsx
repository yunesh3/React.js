import { useMyhook } from "../Context/Usercontext"
import React from 'react'

let Task1=()=>{
    let {empName}=useMyhook()
    return(
        <>
            <h3>This is my Task1</h3>
            <p>Print the employee name : {empName}</p>
        </>
    )
}
export default Task1