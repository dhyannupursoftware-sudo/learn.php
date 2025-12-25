import React from "react";
import "./App.css";

function Header(props){
    return(
        <header className="header">
            <h1>{props.title}</h1>
            <h1 style={{
                color:"black",
                borderLeft:"10px solid green",
                borderRight:"10px solid green",
                backgroundColor:"lightblue",
                borderRadius:"10px",
                width:"500px",
                marginLeft:"500px"

            }}>REACT ALL PROJECT</h1>
        </header>
    );
}
export default Header;