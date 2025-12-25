import React, { useState } from "react";

export default function SnapShot() {
  const [count, setCount] = useState(0);
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [number, setNumber] = useState(0);

  function handleFunctionQueue() {
    console.log("Before:", count);
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
    console.log("After:", count); 
  }

  async function handleRequest() {
    setPending(p => p + 1);
    await delay(4000);
    setPending(p => p - 1);
    setCompleted(c => c + 1);
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function handleClick() {
    setNumber(number + 4);
    setTimeout(() => {
      alert("Number value: " + number);
    }, 2000);
  }

  return (
    <div 
     style={{border:"none",
            borderRadius:"10px",
            width:"400px",
            height:"500px",
            margin:"15px",
            padding:"30pxpx"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            textAlign:"center"    
            
        }}>
            <h1>SNAPSHOT</h1>
      <h2 style={{
         border:"none",
         borderRadius:"10px",
         backgroundColor:"lightblue",
         padding:"5px",
         margin:"20px",
      }}>Count: {count}</h2>
      <button onClick={handleFunctionQueue}>Increase Count</button>

      <h3>Pending: {pending}</h3>
      <h3>Completed: {completed}</h3>
      <button onClick={handleRequest}>Handle Request</button>

      <h3>Number: {number}</h3>
      <button onClick={handleClick}>Increase Number</button>
    </div>
  );
}