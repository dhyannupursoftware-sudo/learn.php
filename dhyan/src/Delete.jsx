import { useState } from "react";

let list =[
    {id: 0, name:'Patel Dhyan'},
    {id: 1, name:'Patel Krushna'},
    {id: 2, name:'Jain Prashuk'} 
];

export default function Delete() {
    const [clear, setClear] = useState(list);

    return (
        <div style={{border:"none",
            margin:"15px",
            width:"250px",
            height:"300px",
            textAlign:"center",
            padding:"15px",
            borderRadius:"10px",
            backgroundColor:"whitesmoke"

        }}>
            <h1>DELETE ITEM</h1>
            <ul>
                {clear.map(clan => (
                    <li key={clan.id}>
                        {clan.name}{'  '}

                        <button onClick={() => {
                            setClear(clear.filter(a => a.id !== clan.id))
                        }}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}