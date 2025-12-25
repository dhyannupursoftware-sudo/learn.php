import { useRef } from "react";

export default function Time () {
    let ref = useRef(0);

    function handleClick() {
        ref.current = ref.current + 1;
        alert("you clicked" + ref.current + "times!");
    }

    return (
        <div style={{border:"none",
            borderRadius:"10px",
            backgroundColor:"whitesmoke",
            width:"300px",
            height:"100px",
            disply:"flex",
            justifyContent:"center",
            alignItems:"center",
            paddingLeft:"90px"
        }}>
        <button onClick={handleClick}>Click Me!!</button>
        </div>
    );
}