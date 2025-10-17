// Homestays.js
import React from "react";
import { homestays } from "../api/api";
import "../App.css";

function Homestays() {
  return (
    <div className="homestays">
      <h2>Available Homestays</h2>
      <div className="homestay-grid">
        {homestays.map((home) => (
          <div key={home.id} className="homestay-card">
            <img src={home.image} alt={home.title} />
            <div className="homestay-info">
              <h3>{home.title}</h3>
              <p>{home.location}</p>
              <span className="price">₹{home.price} per night</span>
              <p>⭐ {home.rating}</p>
              <button className="btn">Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Homestays;
