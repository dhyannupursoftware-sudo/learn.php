import { useState } from "react";

export default function Student(){

    const [student,setStudent]=useState({
        name:"patel dhyan",
        Grade:"A",
        city:"bharuch"
    })
    function changeCity() {
        setStudent({...student, city: "palej", Grade: "B+"}) 
    }

    return(
        <div style={{border:"none",
            borderRadius:"10px",
            width:"300px",
            padding:"10px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke"    
            
        }}>
            <h2>CITY CHANGE</h2>
            <p>Name : {student.name}</p> 
            <p>Grade : {student.Grade}</p>
            <p>City : {student.city}</p>

            <button onClick={changeCity}>change city</button>
        
</div>
    )
}
