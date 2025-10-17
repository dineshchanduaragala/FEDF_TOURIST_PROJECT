// src/components/Navbar.js
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Navbar({ isLoggedIn, userRole, userName, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/login");
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-left">
        <h2 className="logo">🏡 TravelMate</h2>
        <div className="scroll-text">✨ Explore the best homestays, attractions & guides! ✨</div>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>

        {!isLoggedIn && (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
          </>
        )}

        {isLoggedIn && userRole === "tourist" && (
          <>
            <li><Link to="/homestays">Homestays</Link></li>
            <li><Link to="/attractions">Attractions</Link></li>
          </>
        )}

        {isLoggedIn && userRole === "guide" && (
          <li><Link to="/guide">My Profile</Link></li>
        )}

        {isLoggedIn && userRole === "admin" && (
          <li><Link to="/admin">Admin Panel</Link></li>
        )}

        {isLoggedIn && (
          <>
            <li style={{ marginLeft: 12, fontWeight: 600 }}>{userName}</li>
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
