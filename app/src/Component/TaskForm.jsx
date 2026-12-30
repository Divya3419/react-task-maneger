import { useState } from "react";

export const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      return alert("Plesase enter a task");
    }
    setTasks([...tasks, title]);
    setTitle("");
  };

  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>
      {tasks?.length>0 ? (
        tasks.map((task, index) => {
          return <p key={index}>{task}</p>;
        })
      ) : (
        <p>No tasks yet</p>
      )}
    </>
  );
};
