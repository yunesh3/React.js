let App=()=>{
  let hello=()=>{
    alert('This is demo event')
  }
  let msg=(name)=>{
    alert(`you click the second button am i right ${name}`)
  }
  let btn3=()=>{
    a=prompt(" enter any words ")
  }
  return(
    <>
    <h1>Event example</h1>
    <button onClick={hello}>Click me</button>
    <button onClick={()=>msg("yunesh")}>Second click</button>
    <button onClick={btn3} id="con">button3</button>
    <p>jdkbkbj</p>
    </>
  )
}
export default App