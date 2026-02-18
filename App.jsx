import React from 'react'
import Home from './Home'
import Hooks from'./hooks'
const App = () => {
  const name = "Deepak"
  return (
  
    <div>
      app
   <button>   click
    </button>
    <Home fullname = {name}/>
    <Hooks/>
    </div>
  )
}
export default App