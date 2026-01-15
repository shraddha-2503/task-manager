import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from "./assets/tasktrack-logo.jpeg";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [category, setCategory] = useState("Work");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks/all");
      setTasks(res.data);
    } catch {
      toast.error("Failed to load tasks");
    }
  };

  const addTask = async () => {
    if (!task.trim()) {
      toast.error("Task cannot be empty");
      return;
    }

    await axios.post("http://localhost:5000/tasks/add", {
      title: task,
      category,
      dueDate,
    });

    toast.success("Task added");
    setTask("");
    setDueDate("");
    fetchTasks();
  };

  const toggleComplete = async (t) => {
    await axios.put(`http://localhost:5000/tasks/update/${t._id}`, {
      completed: !t.completed,
    });

    toast.success(!t.completed ? "Task completed ✅" : "Task marked pending");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/delete/${id}`);
    toast.warn("Task deleted");
    fetchTasks();
  };

  const updateTask = async (id) => {
    if (!editingText.trim()) return;

    await axios.put(`http://localhost:5000/tasks/update/${id}`, {
      title: editingText,
    });

    toast.success("Task updated");
    setEditingId(null);
    setEditingText("");
    fetchTasks();
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No due date";

    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "Completed") return t.completed;
    if (filter === "Pending") return !t.completed;
    return true;
  });

  return (
    <>
      
      <div className="app-header">
        <img src={logo} alt="TaskTrack Logo" className="app-logo" />
        <span className="app-title">TaskTrack</span>
      </div>

      <div className="container">
        <h1>Add Tasks</h1>

       
        <div className="input-section">
          <input
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Work</option>
            <option>Study</option>
            <option>Personal</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button onClick={addTask}>Add</button>
        </div>

        
        <div className="filters">
          <button onClick={() => setFilter("All")}>All</button>
          <button onClick={() => setFilter("Completed")}>Completed</button>
          <button onClick={() => setFilter("Pending")}>Pending</button>
        </div>

        
        <ul>
          {filteredTasks.map((t) => (
            <li key={t._id} className={t.completed ? "completed" : ""}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleComplete(t)}
              />

              {editingId === t._id ? (
                <>
                  <input
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />
                  <button className="save-btn" onClick={() => updateTask(t._id)}>
                    Save
                  </button>
                </>
              ) : (
                <>
                  <div className="task-info">
                    <strong>{t.title}</strong>
                    <small>
                      {t.category} | {formatDate(t.dueDate)}
                    </small>
                  </div>

                  <button
                    className="edit-btn"
                    onClick={() => {
                      setEditingId(t._id);
                      setEditingText(t.title);
                    }}
                  >
                    Edit
                  </button>
                </>
              )}

              <button
                className="delete-btn"
                onClick={() => deleteTask(t._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        <ToastContainer position="top-right" autoClose={2000} />
      </div>
    </>
  );
}

export default App;
