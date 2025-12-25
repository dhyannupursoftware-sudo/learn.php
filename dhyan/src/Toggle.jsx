import { useState } from "react";

export default function Toggle(){

    const [toggle,setToggle]=useState(false);

    return(
        <div style={{border:"none",
            margin:"15px",
            width:"250px",
            height:"200px",
            textAlign:"center",
            padding:"15px",
            borderRadius:"10px",
            backgroundColor:"whitesmoke"

        }}>
            <h2>LIKE BUTTON</h2>
        <button onClick={() => setToggle(!toggle)}>
            {!toggle ?"❤️liked" : "🤍like"}
        </button><br />
        {!toggle && <p>Thanks for one like ❤️ !!</p>}

</div>
    )
}