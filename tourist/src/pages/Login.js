// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("tourist");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUsers = JSON.parse(localStorage.getItem("mock_users") || "[]");
    const user = storedUsers.find(u => u.username === username && u.password === password && u.role === role);

    if (!user) {
      alert("Invalid credentials or wrong role selected");
      return;
    }

    const userObj = { username: user.username, role: user.role, id: user.id };
    localStorage.setItem("user", JSON.stringify(userObj));
    if (onLogin) onLogin(userObj);

    if (role === "tourist") navigate("/");
    else if (role === "guide") navigate("/guide");
    else if (role === "admin") navigate("/admin");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "8px" }}
          >
            <option value="tourist">Tourist</option>
            <option value="guide">Guide</option>
            <option value="admin">Admin</option>
          </select>

          <button className="btn" type="submit" style={{ background: "#457b9d", color: "white" }}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
