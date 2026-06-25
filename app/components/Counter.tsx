"use client"
import { useState } from "react"



const Counter = () => {
    const [count, setCount] = useState(0)
  return (
    <div className="rounded-lg border p-4">
        <p className="text-xl">Amount: {count}</p>
        <button 
          onClick={()=>setCount(count+1)} 
          className="mt-4 rounded bg-black px-4 py-2 text-white"
        >Add</button>
    </div>
  )
}
export default Counter