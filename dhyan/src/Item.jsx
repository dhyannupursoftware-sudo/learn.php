import { useState } from "react";

let nextId = 0;

export default function Item(){
    const [name , setName]= useState('');
    const [art , setArt]= useState([]);

  function  functionDelete(id)  {
        setArt(art.filter((item) => item.id !==id));
    }

    return(
        <div
        style={{border:"none",
            borderRadius:"10px",
            width:"500px",
            height:"auto",
            padding:"10px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            margin:"20px"    
            
        }}>
            <h1>Add Item Name : </h1>
            <input value={name} onChange={e => setName(e.target.value)} /> {"  "}
        <button onClick={
            () => setArt([
                ...art,
                {id: nextId++, name: name}
                ])
                } >Add</button>

                <ul >
                    {art.map(art => (
                        <li key={art.id}
                     style={{border:"none",
                            borderRadius:"10px",
                            backgroundColor:"lightblue",
                            padding:"7px",
                            margin:"17px"
                }} >{art.name}
                <button onClick={() => functionDelete        (art.id)}>Delete</button>
                </li>
            
                    ))}
                </ul>
        </div>
    );
}