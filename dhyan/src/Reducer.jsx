import { useState } from "react";
import AddTask from './AddTask.jsx';
import TaskList from './TaskList.jsx'; 

export default function Reducer() {   
  const [tasks, setTasks] = useState(initialTasks);

  function handleAddTask(text) {
    setTasks([
      ...tasks,
      {
        id: nextId++,
        text: text,
        done: false,
      },
    ]);
  }

  function handleChangeTask(task) {
    setTasks(
      tasks.map((t) => (t.id === task.id ? task : t))
    );
  }

  function handleDeleteTask(taskId) {
    setTasks(tasks.filter((t) => t.id !== taskId));
  }

  return (
    <div style={{border:"none",
            borderRadius:"10px",
            width:"600px",
            height:"auto",
            margin:"15px",
            padding:"20px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            textAlign:"center"    
            
        }}>
      <h1>List Item</h1>
      <h3 style={{color:"gray",
      paddingRight:"420px"
                 
      }}>Enter List Item:</h3>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}

let nextId = 3;
const initialTasks = [
  { id: 0, text: 'ROYAL ENFIELD HUNTER 350', done: true },
  { id: 1, text: 'ROYAL ENFIELD METEOR 450', done: false },
  { id: 2, text: 'ROYAL ENFIELD CLASSIC 650', done: false },
];
