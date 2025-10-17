// src/pages/Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Signup({ onSignup }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("tourist"); // default role
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email || !username || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem("mock_users") || "[]");

    if (storedUsers.find(u => u.username === username)) {
      alert("Username already taken");
      return;
    }
    if (storedUsers.find(u => u.email === email)) {
      alert("Email already registered");
      return;
    }

    const newUser = { id: Date.now(), email, username, password, role };
    storedUsers.push(newUser);
    localStorage.setItem("mock_users", JSON.stringify(storedUsers));

    const userObj = { username: newUser.username, role: newUser.role, id: newUser.id };
    localStorage.setItem("user", JSON.stringify(userObj));
    if (onSignup) onSignup(userObj);

    // Redirect based on role
    if (role === "tourist") navigate("/");
    else if (role === "guide") navigate("/guide");
    else if (role === "admin") navigate("/admin");
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h2>Signup</h2>
        <form onSubmit={handleSignup} className="signup-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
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
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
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
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
