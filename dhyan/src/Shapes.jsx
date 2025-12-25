import { useState } from "react";

let shapeList = [
    {id: 0, type: 'circle', x: 50, y: 100},
    {id: 1, type: 'square', x: 150, y: 100},
    {id: 2, type: 'circle', x: 250, y: 100}
];

export default function Shapes() {
    const [shapes, setShapes] = useState(shapeList);

    function handleClick() {
        const nextShapes = shapes.map (shape => {
            if (shape.type === 'square'){
                return shape;
            } else {
                return {
                    ...shape,
                    y: shape.y + 50,
                };

            
            }
        });
    
    setShapes(nextShapes);
}

return (
    <>
    <div style={{position: "relative",
                  border:"none",
            borderRadius:"10px",
            width:"500px",
            height:"500px",
            padding:"10px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            margin:"20px" ,
        
      
    }}>
      <button onClick={handleClick}>
        Move circles down!
      </button>
      {shapes.map(shape => (
        <div
          key={shape.id}
          style={{
          background: 'purple',
          position: 'absolute',
          left: shape.x,
          top: shape.y,
          borderRadius:
            shape.type === 'circle'
              ? '50%' : '',
          width: 20,
          height: 20,
        }} />
      ))}
      </div>
    </>
  );
}