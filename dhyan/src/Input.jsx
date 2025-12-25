import { useState } from "react";

export default function Input(){

    const [name,setName]= useState("")
    const [email,setEmail]=useState("")

    return (
        <div style={{border:"none",
            borderRadius:"10px",
            width:"300px",
            height:"400px",
            margin:"15px",
            padding:"20px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke"    
            
        }}>
              <h2>INPUT ONCHANGE</h2>
              <h3>Enter your name</h3> 
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} /> <br /> <br />
               <h3>Enter your Email </h3>
                <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} /> <br /> <br />




          
            <p><strong>Name :-</strong> {name}</p> 
             <p><strong>Email :-</strong> {email}</p> 
        </div>

        
    )
}