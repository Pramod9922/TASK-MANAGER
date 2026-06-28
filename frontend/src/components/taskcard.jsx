import axios from "axios";

function TaskCard({ task, fetchTasks }) {
  const deleteTask = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/api/tasks/delete/${task._id}`, {
        headers: {
          Authorization: token,
        },
      });
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };
  const updateTask = async (title, description) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/tasks/update/${task._id}`,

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

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleTask = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/tasks/toggle/${task._id}`,
        {},
        {
          headers: {
            Authorization: token,
          },
        },
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        border: "1px solid black",
        margin: "10px",
        padding: "10px",
        width: "500px"
      }}
    >
      <div style={{justifyContent: "space-between", borderRadius: "5px", border: "3px solid black", padding: "5px" ,display:"block"}}>
      <h3 style={{borderRadius: "5px", border: "3px solid black"}}>{task.title}</h3>
<br />

      <p style={{borderRadius: "5px", border: "3px solid black"}}>{task.description}</p>
<br />


      <p style={{borderRadius: "5px", border: "3px solid black"}}>Status :{task.completed ? " Completed" : " Pending"}</p>

      </div>

      <br />  
      <br />  

      <button onClick={toggleTask} style={{ display:"inline",margin:"25px auto",backgroundColor:"blue",color:"white",border:"2px solid black",fontSize:"16px",cursor:"pointer",marginRight:"10px"}}>
        {task.completed ? "Mark Pending" : "Mark Complete"}
      </button>

      <button style={{ display:"inline",margin:"25px auto",backgroundColor:"orange",color:"white",border:"2px solid black",fontSize:"16px",cursor:"pointer",marginRight:"10px"}}
        onClick={() => {
          const newTitle = prompt("Enter New Title", task.title);

          const newDescription = prompt(
            "Enter New Description",
            task.description,
          );

          updateTask(newTitle, newDescription);
        }}
      >
        Edit
      </button>

      <button style={{ display:"inline",margin:"25px auto",backgroundColor:" red",color:"white",border:"2px solid black",fontSize:"16px",cursor:"pointer",marginRight:"10px"}}
        onClick={deleteTask}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskCard;
