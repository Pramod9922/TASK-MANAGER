import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css"

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import StatsCard from "../components/statuscard";

import Navbar from "../components/Navbar";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [keyword, setKeyword] = useState("");

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/tasks/all", {
        headers: {  
          Authorization: token,
        },
      });

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/tasks/stats", {
        headers: {
          Authorization: token,
        },
      });

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const searchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/tasks/search?keyword=${keyword}`,
        {
          headers: {
            Authorization: token,
          },
        },
      );

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");

    window.location.href = "/";
  };

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#7fccdc",
      }}
    >
      <h1>Task Dashboard</h1>
      <hr />

      <Navbar />
      <hr />
<div className="search-box">
      <input
        type="text"
        placeholder="Search Task"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button onClick={searchTasks}>Search</button>
      </div>
     <br />
      <br />
      <br />
      <TaskForm fetchTasks={fetchTasks} fetchStats={fetchStats} />



      <br />
      <br />
      <br />
      <StatsCard
        totalTasks={stats.totalTasks}
        completedTasks={stats.completedTasks}
        pendingTasks={stats.pendingTasks}
      />

      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} fetchTasks={fetchTasks} />
      ))}
    </div>
  );
}

export default Dashboard;
