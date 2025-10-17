// Home.js
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Home({ isLoggedIn }) {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to TravelMate</h1>
          <p>Discover beautiful attractions and explore the culture around you.</p>
          <div className="hero-buttons">
            <Link to="/attractions" className="btn-primary">
              Explore Attractions
            </Link>
            {!isLoggedIn && (
              <Link to="/login" className="btn-secondary">
                Login to Continue
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Attractions Section */}
      <section className="attractions">
        <h2>Top Attractions</h2>
        <div className="attraction-list">
          <div className="attraction-card">
            <img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" alt="Beach Paradise" />
            <h3>Beach Paradise</h3>
            <p>Relax under the sun with crystal-clear waters and palm trees.</p>
          </div>

          <div className="attraction-card">
            <img src="https://images.unsplash.com/photo-1503264116251-35a269479413" alt="Mountain Escape" />
            <h3>Mountain Escape</h3>
            <p>Adventure awaits in scenic mountain trails and serene valleys.</p>
          </div>

          <div className="attraction-card">
            <img src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba" alt="Historic Fort" />
            <h3>Historic Fort</h3>
            <p>Experience the stories of the past through magnificent architecture.</p>
          </div>
        </div>
        <div className="see-more">
          <Link to="/attractions" className="btn">
            See All Attractions
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
