import React from "react";
import { attractions } from "../api/api";
import "../App.css";

function Attractions() {
  return (
    <div className="attractions">
      <h2>Nearby Tourist Attractions</h2>
      <div className="homestay-grid"> {/* reuse grid layout for side-by-side cards */}
        {attractions.map((place) => (
          <div key={place.id} className="attraction-card">
            <img src={place.image} alt={place.name} />
            <div className="attraction-info">
              <h3>{place.name}</h3>
              <p>{place.location}</p>
              <p>{place.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Attractions;
