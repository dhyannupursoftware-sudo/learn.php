import { useState } from "react";

export default function Move() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect(); 
        setPosition({
          x: e.clientX - rect.left, 
          y: e.clientY - rect.top, 
        });
      }}
      style={{
        position: "relative",
        width: "500px",
        height: "300px",
        margin: "15px",
        padding: "20px",
        textAlign: "center",
        backgroundColor: "whitesmoke",
        borderRadius: "10px",
        overflow: "hidden",
    
      }}
    >
    
      <div
        style={{
          position: "absolute",
          backgroundColor: "blue",
          borderRadius: "50%",
          width: "20px",
          height: "20px",
          transform: `translate(${position.x}px, ${position.y}px)`, 
           left: -10,
        top: -10,
        width: 20,
        height: 20,
          pointerEvents: "none", 
        }}
      />
      <h3>Move your mouse inside the box 👀</h3>
    </div>
  );
}
