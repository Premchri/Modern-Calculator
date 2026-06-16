import React, { useState } from 'react'
import 'animate.css'
import { ToastContainer, toast } from 'react-toastify'

const App = () => {
  const[result,setResult] = useState(0)
  const[expression,setExpression] = useState("")

  const buttons = [
   ["7", "8", "9", "*"],
    ["4", "5", "6", "/"],
     ["1", "2", "3", "-"],
      ["0", ".", "=", "+"],
  ]
  const calculate=(input)=>{
    if(input === "="){
      try{
        const result = eval(expression)
    setResult(result.toFixed(2))
      return
      }
      catch(err){
      toast.error("Invalid Expression")
      }
    
    }
   setExpression((prev)=>prev+input)
  }
const reset=()=>{
  setResult(0)
  setExpression("")
}

  return (
    <div className='overflow-hidden bg-gray-200 flex items-center justify-center h-screen'>
      <div className='rounded-2xl p-8 bg-white shadow-4xl w-lg animate__animated animate__slideInUp border border-gray-600'>
      <div className='flex justify-between items-center'>
      <h1 className='text-xl font-medium'>Calculator</h1>
      <h1 className='text-4xl font-bold'>={result}</h1>
      </div>
      <input 
      value={expression}
      className='border p-3 w-full border-gray-300 rounded-lg text-right'
      placeholder='Expression'
      onChange={(e)=>setExpression(e.target.value.trim())}
      />
      <div className='space-y-4 mt-3'>
      {
        buttons.map((arr,arrindex)=>(
        <div key={arrindex} className='grid grid-cols-4 gap-4'>
        {
          arr.map((item,index)=>(
            <button key={index} onClick={()=>calculate(item)}
            className='p-8 rounded-lg bg-blue-500 text-white text-xl font-bold hover:bg-blue-600 active:scale-80 transition duration-300 hover:scale-110'
            >{item}</button>
          ))
        }
        </div>
        ))
      }
      <button onClick={reset}
      className='bg-rose-500 text-white font-medium w-full p-3 rounded-lg hover:scale-110 active:scale-80 transition duration-300'
      >Reset</button>
      </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default App
