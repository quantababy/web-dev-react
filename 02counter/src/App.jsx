import { useState } from 'react'

function App() {

  const [counter,setCounter]=useState(15)
  // let counter=15           this won't make any change in count visually on screen rather changes can be seen in browser console
  const addvalue = () =>{
/*
  setCounter(counter+1)
  setCounter(counter+1)
  setCounter(counter+1) 
  */      // this will say its one operation being performed i.e 1 increment -> reconcilation algorithm or say its due to concept of state
  setCounter((prevCounter)=>prevCounter+1)
  setCounter((prevCounter)=>prevCounter+1)
  setCounter((prevCounter)=>prevCounter+1)
  setCounter((prevCounter)=>prevCounter+1)
  }


  const removeValue = () =>{

  setCounter(counter-1)
  }


  return (
    <>
      <h1>react course  {counter}</h1>
      <h2>counter value: {counter}</h2>
      <button 
      onClick={addvalue}
      >add value</button> {" "}
      <button
      onClick={removeValue}
      >remove value</button> {" "}
      <p>footer: {counter} </p>
    </>
  )
}

export default App
