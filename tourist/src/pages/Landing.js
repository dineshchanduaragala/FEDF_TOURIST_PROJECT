import React from "react";
import { Link } from "react-router-dom";
import { homestays, attractions } from "../api";

function Landing() {
  const isLoggedIn = localStorage.getItem("user");

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Homestay Explorer</h1>
        <p>Discover amazing stays and explore local attractions!</p>
        <Link to={isLoggedIn ? "/homestays" : "/login"} className="btn">
          Get Started
        </Link>
      </section>

      {/* Attractions First */}
      <section className="featured">
        <h2>Popular Attractions</h2>
        <div className="featured-grid">
          {attractions.map((attraction) => (
            <div className="card" key={attraction.id}>
              <img src={attraction.image} alt={attraction.name} />
              <div className="card-content">
                <h3>{attraction.name}</h3>
                <p>{attraction.location}</p>
                <p>{attraction.description}</p>
                <Link
                  to={isLoggedIn ? `/attractions/${attraction.id}` : "/login"}
                  className="btn btn-outline"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Homestays Next */}
      <section className="featured">
        <h2>Featured Homestays</h2>
        <div className="featured-grid">
          {homestays.map((home) => (
            <div className="card" key={home.id}>
              <img src={home.image} alt={home.title} />
              <div className="card-content">
                <h3>{home.title}</h3>
                <p>{home.location}</p>
                <p>₹{home.price} / night | ⭐ {home.rating}</p>
                <Link
                  to={isLoggedIn ? `/homestays/${home.id}` : "/login"}
                  className="btn btn-outline"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Landing;
