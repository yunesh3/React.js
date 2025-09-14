// import Login from "./component/login"
// import Signup from "./component/signup"


import Home from "./component/home"
import ListComponent from "./component/listComponent"
import Login from "./component/login"
import Signup from "./component/signup"

// todo: condition rendering using if-else

// let App=()=>{
//   let is_signout=true
//   if (is_signout)
//   {
//     return(
//       <>
//         <Signup/>
//       </>
//     )
//   }
//   else
//   {
//     return(
//       <>
//         <Login/> 
//       </>
//     )
//   }
// }
// export default App


// todo: condition rendering using ternary operator


// const App=()=>{
//   let isloggedin=false
//   let a=10
//   let num=5
//   return(
//     <>
//       {
//         isloggedin ? <Home/> : <Login/>
//       }

//       {
//         a>5 ? <h1>a is greater than 5</h1> : <h1>a is smaller than 5</h1>
//       }

//       {
//         num%2==0 ? <h1>It is even number</h1> : ""
//       }

//       {/* using && operator */}
//       {
//        num%2!==0 && <h1>It is odd number</h1> 
//       }
//     </>
//   )
// }
// export default App



let App=()=>{
  return(
    <>
      <ListComponent/>
    </>
  )
}
export default App