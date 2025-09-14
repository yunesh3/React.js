import React from 'react'
import User1 from './Component/User1'
import ContextProvider from './Context/Usercontext'
import User2 from './Component/User2'

const App = () => {
  return (
    <>
      <h1>heyyy! buddy</h1>
      <ContextProvider>
        <User1/>
        <User2/>
      </ContextProvider>
    </>
  )
}

export default App