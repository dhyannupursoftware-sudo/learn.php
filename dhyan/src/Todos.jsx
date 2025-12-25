import { useState } from "react";


export default function Todos (){

    const [todos,setTodos]=useState('')
    const [todo,setTodo]=useState([])

    const handleClick=(e) => {
        e.preventDefault();
        if(todos){
            setTodo([...todo, {text : todos, complated: false}])
            setTodos('')
        }

    }

    const handleDelete=(index) => {
          const dhyan = [...todo];
          dhyan[index].completed = !dhyan[index].completed 
          setTodo(dhyan)


    }
    return(
        <div style={{border:"none",
            borderRadius:"10px",
            width:"500px",
            padding:"10px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke"    
            
        }}>
            <h1>TODOS APP</h1>

            <form onSubmit={handleClick}>

            <input type="text" placeholder="Add your todo"
            value={todos} onChange={(e)=> setTodos(e.target.value)} />

                <button type="submit">Add Todo</button>
            </form>

     <ul>
       {todo.map((todo,index)=>(
          <li key={index}>
          <span style={{textDecoration: todo.complated ? 'line-through': 'none' }}>{todo.text}</span>
             <button
         onClick={() => handleDelete(index)}>Delete</          button>       
                    </li>
                )
                )}
            </ul>
        </div>
    );
}