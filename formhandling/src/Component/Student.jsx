import { useState } from "react";

let Student=()=>{
    let [sname,setSname]=useState("")
    let [ph,setPh]=useState("")
    let [pass,setPass]=useState("")

    let handleSubmit=(e)=>{
        e.preventDefault()
        console.log('submitted');
        console.log({sname,ph,pass});
        setSname("")
        setPh("")
        setPass("")

        
    }
    let handleSname=(e)=>{
        setSname(e.target.value)
    }
    let handlePass=(e)=>{
        setPass(e.target.value)
    }

    return(
        <>
            <div className="outer">
                <h2>STUDENT FORM</h2>
                <div className="inner">
                        <form action="" onSubmit={handleSubmit}>
                        <label htmlFor="">Student Name</label>
                        <input type="text" placeholder="Enter name" onChange={handleSname} value={sname}/>
                        <label htmlFor="">Student phno</label>
                        <input type="number" placeholder="phone number" onChange={(e)=>setPh(e.target.value)} value={ph}/>
                        <label htmlFor="">Password</label>
                        <input type="password" placeholder="Password" onChange={handlePass} value={pass}/>
                        <button>submit</button>
                        </form>
                </div>

            </div>
        </>
    )
}
export default Student