import React,{useEffect, useState} from "react";

export default function Eff() {
    const [count, setCount] = useState(0);
    const [color, setColor] = useState("lightblue");

    useEffect(() => {
        document.title = `Count: ${count}`;
    },[count]);
    console.log(count,"change state")

    useEffect(() => {
        if (count % 2 === 0){
            setColor("lightblue");
        } else {
            setColor("lightgreen");
        }
    },[count]);

    return(
        <div div
      style={{
        height: "40vh",
        width:"500px",
        backgroundColor: color,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "background-color 0.5s ease",
        border:"none",
        borderRadius:"10px",
        backgroundColor:"whitesmoke"
      }}>
            <h1>Synchronizing with Effects</h1>
            <h2>Count: {count}</h2>

              <button onClick={() => setCount(count + 1)}style={{
          padding: "10px 20px",
          fontSize: "18px",
          borderRadius: "8px",
          cursor: "pointer",
        }}>Increase</button>
        </div>
    );
} 