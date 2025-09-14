import React, { useReducer } from 'react'
const App = () => {
  let reducer = (state, action) => {
    if (action.type == "increment") {
      return state + 1
    }
    else if (action.type == "decrement") {
      return state - 1
    }
    else if (action.type == "reset") {
      return 0
    }
  }
  let [count, dispatch] = useReducer(reducer, 0)

  return (
    <>
      <div className="app-outer">
        <div className="app-middle">
        <h1 style={{ textAlign: "center" }}>useReducer Example</h1>
        <h3>count is : {count}</h3>
        <div className="app-button">
        <button onClick={() => dispatch({ type: "increment" })}>increment</button>
        <button onClick={() => dispatch({ type: "decrement" })}>decrement</button>
        <button onClick={() => dispatch({ type: "reset" })}>reset</button>
        </div>
        </div>
      </div>

    </>
  )
}
export default App