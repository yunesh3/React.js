import { useMyhook } from "../Context/Usercontext"

let Task2=()=>{
    let {age}=useMyhook()
    return(
        <>
            <h2>This is my Task2</h2>
            <p>Employee age is :{age}</p>
        </>
    )
}
export default Task2