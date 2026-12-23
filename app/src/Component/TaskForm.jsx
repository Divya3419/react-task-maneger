import { useState } from "react";




export const TaskForm =()=>{
    const [title,setTitle]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!title.trim()){
            return alert("Plesase enter a task")
        }
        setTitle("");
    }

    return(
        <>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" placeholder="Add Task" value={title} onChange={(e)=>setTitle(e.target.value)}/>
                <button type="submit">Add Task</button>
            </form>
        </>
    )
}

