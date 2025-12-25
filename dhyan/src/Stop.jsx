import { useState, useRef } from "react";

export default function Stop() {
    const [startTime, setStartTime] = useState(null);
    const [now, setNow] = useState(null);
    const intervalRef = useRef(null);

    function handleStart(){
        setStartTime(Date.now());
        setNow(Date.now());

        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setNow(Date.now());
        },10);
    }
    function handleStop(){
        clearInterval(intervalRef.current);
    }

    let secondsPassed = 0;
    if(startTime != null && now !=null) {
        secondsPassed = (now - startTime) / 1000;
    }

    return (
        <div style={{border:"none",
            borderRadius:"10px",
            width:"500px",
            height:"auto",
            margin:"30px",
            padding:"20px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            textAlign:"center",
            display:"flex",
            justifyContent:"space-between"

            
        }}>
            <h1>Time Passed: {secondsPassed.toFixed(3)}</h1>
            <button onClick={handleStart}>Start</button>
            <button onClick={handleStop}>Stop</button>
        </div>
    );
}