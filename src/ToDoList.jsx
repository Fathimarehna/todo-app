import React, { useState} from "react";
function ToDoList()
{

    const [tasks,setTasks] =useState([])
    const [newTask,setNewTask] =useState("")

    function handleInputChange(event)

    {
        setNewTask(event.target.value)

    }

    function addTask()
    {
        if(newTask.trim()!=="")
        {
            setTasks(prev=>[...prev,newTask])
            setNewTask("")

        }
        

    }

    function deleteTask(index)
    {
        const updated=tasks.filter((_,i)=>i!=index)
        setTasks(updated)
    }

    function moveupTask(index)
    {
        if(index>0)
        {
            const updated=[...tasks];
            [updated[index],updated[index-1]]=[updated[index-1],updated[index]];
            setTasks(updated);
        }
        
    }

    function movedownTask(index)
    {
        if(index<tasks.length-1)
        {
            const updated=[...tasks];
            [updated[index],updated[index+1]]=[updated[index+1],updated[index]];
            setTasks(updated);
        }
        
        
    }






    return(
    <div className="todolist">

        <h1>TO DO APP</h1>
        <div>
            <input type="text" placeholder="Enter a task.." 
            value={newTask}
            onChange={handleInputChange}/>
            <button className="addbutton" onClick={addTask}>ADD</button>
        </div>
        <ol>
            {tasks.map((task,index)=><li key={index}><span className="text">{task}</span>
            <button className="delete" onClick={()=>deleteTask(index)}>DELETE</button>
              <button className="movebtn" onClick={()=>moveupTask(index)}>👆</button>
              <button className="movebtn" onClick={()=>movedownTask(index)}>👇</button>
            </li>)}
        </ol>

    </div>)

}
export default ToDoList