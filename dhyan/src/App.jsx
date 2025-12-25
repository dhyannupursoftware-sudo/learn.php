import React from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Contect from "./Contect.jsx";
import Counter from "./Counter.jsx";
import Toggle from "./Toggle.jsx";
import Student from "./Student.jsx";
import Input from "./Input.jsx";
import SnapShot from "./Snapshot.jsx";
import Photo from "./Photo.jsx";
import Todos from "./Todos.jsx";
import Delete from "./Delete.jsx";
import Item from "./Item.jsx";
import "./App.css";
import MultiArray from "./MultiArray.jsx";
import Move from "./Move.jsx";
import Shapes from "./Shapes.jsx";
import Show from "./Show.jsx";
import Box from "./Box.jsx";
import Apps from "./Apps.jsx";
import Reducer from "./Reducer.jsx";
import Appx from "./Appx.jsx";
import Time from "./Time.jsx";
import Stop from "./Stop.jsx";
import Nice from "./Nice.jsx";
import "./Nices.css";
import Eff from "./Eff.jsx";
import Onlines from "./Onlines.jsx";




function App(){
    return(
        <div className="app">
            <Header />

            <main>
                <h2>Contact Us</h2>
                   <Onlines />
                <Contect/>
                <Counter />
              
                <Toggle />
                <Student />
                <SnapShot />
                <Input />
                <Photo />
                  <Item />
              
                <Delete />
                  <Shapes />
                  <MultiArray />
                  <Move />
                  <Show />
                  <Box />
                  <Apps />
                  <Reducer />
                  <Appx />
                  <Time />
                  <Stop />
                  <Nice />
                  <Eff />
                 
                
                
            </main>
            
            <Footer text="@ 1901 royal enfiled.hunter 350"/>
        </div>
    );
}
export default App;