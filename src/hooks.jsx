import React, { useState } from 'react'

const Hooks = () => {
    const[count,setcount]= useState(0)
  return (
    <div>
      <p>{count}</p>
      <button onClick={()=>setcount(count+1)}>add</button>
    </div>
  )
}

export default Hooks
