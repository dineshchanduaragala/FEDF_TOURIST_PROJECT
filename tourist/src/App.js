// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Homestays from "./pages/Homestays";
import Attractions from "./pages/Attractions";
import HostDashboard from "./pages/HostDashboard";
import GuideDashboard from "./pages/GuideDashboard";
import AdminPanel from "./pages/AdminPanel";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { homestays as homestaysData, attractions as attractionsData } from "./api/api";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null); // "tourist", "guide", "admin"
  const [userName, setUserName] = useState(null);

  // Shared state for homestays & attractions
  const [homestays, setHomestays] = useState(() => {
    // load from localStorage if present (persistence)
    const stored = localStorage.getItem("homestays");
    return stored ? JSON.parse(stored) : homestaysData;
  });
  useEffect(() => {
    localStorage.setItem("homestays", JSON.stringify(homestays));
  }, [homestays]);

  const [attractions] = useState(attractionsData);

  // Check login state on app load
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const parsed = JSON.parse(user);
        setIsLoggedIn(true);
        setUserRole(parsed.role);
        setUserName(parsed.username);
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleLogin = (userObj) => {
    // userObj = { username, role }
    localStorage.setItem("user", JSON.stringify(userObj));
    setIsLoggedIn(true);
    setUserRole(userObj.role);
    setUserName(userObj.username);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUserRole(null);
    setUserName(null);
  };

  return (
    <Router>
      <div className="app">
        <Navbar isLoggedIn={isLoggedIn} userRole={userRole} userName={userName} onLogout={handleLogout} />

        <div className="container">
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup onSignup={handleLogin} />} />

            {/* Role-protected routes */}
            <Route
              path="/homestays"
              element={
                isLoggedIn && userRole === "tourist" ? (
                  <Homestays homestays={homestays} />
                ) : isLoggedIn && userRole !== "tourist" ? (
                  <Navigate to="/" />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            <Route
              path="/attractions"
              element={
                isLoggedIn && userRole === "tourist" ? (
                  <Attractions attractions={attractions} />
                ) : isLoggedIn && userRole !== "tourist" ? (
                  <Navigate to="/" />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            <Route
              path="/host"
              element={isLoggedIn ? <HostDashboard homestays={homestays} setHomestays={setHomestays} /> : <Navigate to="/login" />}
            />

            <Route
              path="/guide"
              element={isLoggedIn && userRole === "guide" ? (
                <GuideDashboard username={userName} />
              ) : isLoggedIn ? (
                <Navigate to="/" />
              ) : (
                <Navigate to="/login" />
              )}
            />

            <Route
              path="/admin"
              element={isLoggedIn && userRole === "admin" ? (
                <AdminPanel />
              ) : isLoggedIn ? (
                <Navigate to="/" />
              ) : (
                <Navigate to="/login" />
              )}
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
