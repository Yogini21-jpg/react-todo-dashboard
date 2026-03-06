import React, { useState } from "react";
import "./TodoList.css";

function TodoList(){

const [task,setTask]=useState("");
const [deadline,setDeadline]=useState("");
const [tasks,setTasks]=useState([]);

const addTask=()=>{
 if(task!==""){
  setTasks([...tasks,{text:task,completed:false,deadline:deadline}]);
  setTask("");
  setDeadline("");
 }
};

const toggleTask=(index)=>{
 const newTasks=[...tasks];
 newTasks[index].completed=!newTasks[index].completed;
 setTasks(newTasks);
};

const deleteTask=(index)=>{
 const newTasks=tasks.filter((t,i)=>i!==index);
 setTasks(newTasks);
};

const completed = tasks.filter(t=>t.completed).length;
const productivity = tasks.length===0 ? 0 : Math.round((completed/tasks.length)*100);

return(

<div className="container">

<div className="todo-box">

<h1>🚀 Productivity Dashboard</h1>

<div className="input-section">

<input
type="text"
placeholder="Enter task..."
value={task}
onChange={(e)=>setTask(e.target.value)}
/>

<input
type="date"
value={deadline}
onChange={(e)=>setDeadline(e.target.value)}
/>

<button onClick={addTask}>Add</button>

</div>

<div className="stats">

<div className="card">
<h3>Total</h3>
<p>{tasks.length}</p>
</div>

<div className="card">
<h3>Completed</h3>
<p>{completed}</p>
</div>

<div className="card">
<h3>Score</h3>
<p>{productivity}%</p>
</div>

</div>

<ul>

{tasks.map((t,index)=>(
<li key={index}>

<div>

<input
type="checkbox"
checked={t.completed}
onChange={()=>toggleTask(index)}
/>

<span
style={{
textDecoration:t.completed?"line-through":"none",
marginLeft:"8px"
}}
>
{t.text}
</span>

<br/>

<small>📅 {t.deadline}</small>

</div>

<button onClick={()=>deleteTask(index)}>❌</button>

</li>
))}

</ul>

<div className="progress">

<h3>Daily Productivity</h3>

<progress value={productivity} max="100"></progress>

</div>

</div>

</div>

);
}

export default TodoList;
