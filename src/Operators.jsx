import React, { useState } from 'react'

const Operators = () => {
    cons [show,setshow]=useState(false)
  return (
    <div>
        <button onClick={()=>setshow(!show)}>{show?"hide":"show"}</button>
      
    </div>
  )
}

export default Operators
