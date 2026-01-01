import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("user");
  const [token, setToken] = useState("");
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [message, setMessage] = useState("");

  const API_BASE = "http://localhost:5000/api/v1";

  // Register
  const handleRegister = async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      const data = await res.json();
      if (res.ok) setMessage("✅ User registered! Please login.");
      else setMessage(data.error || "❌ Registration failed");
    } catch (err) {
      setMessage(err.message);
    }
  };

  // Login
  const handleLogin = async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        setMessage("✅ Logged in successfully!");
        fetchTasks(data.token);
      } else setMessage(data.error || "❌ Login failed");
    } catch (err) {
      setMessage(err.message);
    }
  };

  // Fetch tasks
  const fetchTasks = async (jwt) => {
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setMessage(err.message);
    }
  };

  // Add task
  const addTask = async () => {
    if (!newTask) return;
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: newTask, completed: false }),
      });
      const data = await res.json();
      if (res.ok) {
        setTasks([...tasks, data]);
        setNewTask("");
        setMessage("✅ Task added!");
      } else setMessage(data.error || "❌ Failed to add task");
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (!token) {
    return (
      <div className="container">
        <h1>Intern Assignment Frontend</h1>

        <div className="card">
          <h2>Register</h2>
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={handleRegister}>Register</button>
        </div>

        <div className="card">
          <h2>Login</h2>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button onClick={handleLogin}>Login</button>
        </div>

        {message && <p className="message">{message}</p>}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <div className="card">
        <input
          placeholder="New Task"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>

        <h3>Your Tasks:</h3>
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task._id}>
              {task.title} - {task.completed ? "✅" : "❌"}
            </li>
          ))}
        </ul>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
