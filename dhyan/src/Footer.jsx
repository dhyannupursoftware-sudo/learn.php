import React from "react";
import "./App.css";

function Footer(props){
  return(
    <footer className="footer">
      <p>{props.text}</p>
    </footer>
  );
}
export default Footer;