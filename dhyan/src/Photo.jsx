import { useState } from "react";
import { sculptureList } from "./data";


export default function Photo(){
    const [index,setIndex] = useState(0);

    function handleClick(){
        if (index < sculptureList.length - 1) {
                 setIndex(index +  1);
                 }else{
                    setIndex(0);
                 }
       
    }
    let sculpture = sculptureList[index];
    return (
        <div style={{
               border:"none",
               borderRadius:"15px",
               backgroundColor:"whitesmoke",
               padding:"20px",
               margin:"25px",

        }}>
            <button onClick={handleClick}>NEXT⏭️</button>
            <h2 style={{
                  border:"none",
                  borderRadius:"10px",
                  backgroundColor:"lightblue",
                  textAlign:"center",
                  padding:"10px",
                  margin:"10px"
            }}>
                  {sculpture.name} {""}
                BY {sculpture.CC}
            </h2>
            <h3>
                ({index +1} of {sculptureList.length})
            </h3>
            <img  
            src={sculpture.url}
            alt={sculpture.alt} 
            height="300"
            width="500"/>
            <p style={{
                textAlign:"center",
                fontSmooth:"10px",
                fontSize:"15px",
                fontStyle:"oblique",
                fontWeight:"bolder"
            }}>
                {sculpture.description}
            </p>
        </div>
    );
}