import { createContext, useContext } from "react";

export let Usercontext=createContext()

const ContextProvider=({children})=>{
    return(
        <Usercontext.Provider value={{empName:'dinga', age:22, job:'developer'}}>
        {children}
    </Usercontext.Provider>
    )
}
export const useMyhook=()=>{
    let p=useContext(Usercontext)
    return p
}
export default ContextProvider