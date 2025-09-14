import { createContext, useContext } from "react";

export let UserContext = createContext()

let ContextProvider=({children})=>{
    return(
        <UserContext.Provider value={{sname:'raghul', age:15, phno: 1234567890}}>
            {children}
        </UserContext.Provider>
    )
}
export let useMyhook=()=>{
    let p = useContext(UserContext)
    return p
}
export default ContextProvider
