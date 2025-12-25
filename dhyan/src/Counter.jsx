import {useState} from "react";

export default function Counter(){
    const [count, setCount]=useState (0);
    const [name, setName]=useState ("click the button and show your name");

    function handleNameChange(){
        if(name==="dhyan"){
            setName("patel");
        }else{
            setName("dhyan");
        }
        
    }
   
function handleIncrement(){
    setCount(count + 1);

}
 function handleDubleIncrement(){
        setCount(count + 2);
    }

 function handleDecrement(){
    if (count > 0) setCount(count - 1);
 }
return(
    <div style={{border:"none",
            borderRadius:"10px",
            width:"400px",
            height:"300px",
            margin:"15px",
            padding:"20px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            textAlign:"center"    
            
        }}>
        <h2 style={{}}>BUTTON COUNTER</h2>
        <h2 style={
            {border:"none",
                borderRadius:"5px",
                backgroundColor:"lightblue",
                padding:"5px",
            }
        }>{count}</h2>
        <h3 style={
            {border:"none",
                borderRadius:"5px",
                backgroundColor:"lightblue",
                padding:"5px",
            }
        }>{name}</h3>
        <div style={{gap:"20px",
                   display:"flex",
                   justifyContent:"center"
        }}>
            <button onClick={handleIncrement} style={btnStyle}>+1</button>
            <button onClick={handleDubleIncrement}style={btnStyle}>+2</button>
            <button onClick={handleDecrement } style={btnStyle}>-1</button>
            <button onClick={handleNameChange} style={btnStyle}>Change Name</button>
        </div>
    </div>
);
}

const btnStyle = {
    backgroundcolor:"green",
    color:"white",
    padding:"10px",
    borderRadius:"8px",


};