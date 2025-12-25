import { useState } from "react";

export default function Show (){
    const [activeIndex, setActiveIndex] = useState(null);
    return(
        <div style={{border:"none",
            borderRadius:"10px",
            width:"700px",
            height:"300px",
            margin:"15px",
            padding:"20px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            textAlign:"center"    
            
        }}>
            <h2>Shering state between component</h2>
            <Panel 
                title="Profission"
                isActive={activeIndex === 0}
                onShow={() => setActiveIndex(0)}
                 >
                    Hello my Name is Dhyan from palej.{<br />}
                    my Number :- 8347030968 {<br />}
                    my Gmail :- pateldhayan12@gmail.com
            </Panel>
            <Panel     title="Information"
                    isActive={activeIndex === 1}
                    onShow={() => setActiveIndex(1)}
                    >
                        Hello My Name is prashuk from Bharuch.{<br />}
                        my Number :- 9725799334 {<br />}
                        my Gmail :- jainprashuk3344@gmail.com

            </Panel>
        </div>
    );
}

function Panel ({
    title,
    children,
    isActive,
    onShow
}) {
    return(
        <section >
            <h3>{title}</h3>
            {isActive ? (
                <p>{children}</p>
            ) : (
                <button onClick={onShow}>
                    Show
                </button>
            )}

        </section>
    );
}