import React from 'react'
import Task1 from './Component/Task1'
import ContextProvider from './Context/Usercontext'
import Task2 from './Component/Task2'

const App = () => {
  return (
    <>
      <h2>The Context Task</h2>   
      <ContextProvider>
        <Task1/>
        <Task2/>
      </ContextProvider>
    </>
  )
}

export default App