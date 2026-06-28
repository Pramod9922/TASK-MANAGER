import { useState } from "react";
import axios from "axios";

function TaskForm({ fetchTasks,fetchStats }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const createTask = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/tasks/create",

        {
          title,
          description,
        },

        {
          headers: {
            Authorization: token,
          },
        },
      );

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: "10px", height: "30px", width: "500px" ,borderRadius:"5px",border:"3px solid black",padding:"5px"}}
      />

      <br />
      <br />
      <br />
    

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      style={{ marginRight: "10px", height: "30px", width: "500px" ,borderRadius:"5px",border:"3px solid black",padding:"5px"}} />

      <br />
      <br />
      <br />

      <button onClick={createTask} style={{ display:"block",margin:"25px auto",backgroundColor:"green",color:"white",border:"2px solid black",fontSize:"16px",cursor:"pointer"}}>
        Add Task
      </button>
    </div>
  );
}

export default TaskForm;
