import ProfileCard from "./components/ProfileCard"
import Student from "./components/Student"

let App = ()=>{
  let student={
    sname:'dinga',
    age:16
  }
  return(
    <div className="header">
    <h1>welcome</h1>
    <hr />
    <div className="con">
    <ProfileCard productName={"mobile"} price={2300}/>
    <ProfileCard productName={"TV"} price={2000}/>
    <ProfileCard productName={"laptop"} price={3000}/>
    </div>
    <div className="b">
      <Student name={student}/>
      <Student name={student}/>
      <Student name={student}/>
    </div>
    </div>
  )
}
export default App
