// src/pages/Host.js
import React, { useState } from "react";
import "../App.css";

function HostDashboard() {
  const [homestays, setHomestays] = useState([
    {
      id: 1,
      name: "Sunset Villa",
      location: "Goa",
      price: 3000,
      bookings: 5,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      id: 2,
      name: "Hilltop Haven",
      location: "Manali",
      price: 2500,
      bookings: 3,
      image:
        "https://images.unsplash.com/photo-1601918774946-25832a4be0d9",
    },
  ]);

  const [newStay, setNewStay] = useState({
    name: "",
    location: "",
    price: "",
    image: "",
  });

  const handleAddHomestay = (e) => {
    e.preventDefault();
    if (!newStay.name || !newStay.location || !newStay.price) return;
    setHomestays([
      ...homestays,
      { ...newStay, id: Date.now(), bookings: 0 },
    ]);
    setNewStay({ name: "", location: "", price: "", image: "" });
  };

  const handleDelete = (id) => {
    setHomestays(homestays.filter((stay) => stay.id !== id));
  };

  const handleEdit = (id) => {
    const stayToEdit = homestays.find((stay) => stay.id === id);
    if (stayToEdit) {
      setNewStay(stayToEdit);
      setHomestays(homestays.filter((stay) => stay.id !== id));
    }
  };

  return (
    <div className="host-dashboard">
      <h2>🏠 Homestay Host Dashboard</h2>
      <p className="host-subtitle">
        Manage your homestays, view bookings, and stay connected with your guests.
      </p>

      {/* Add Homestay Form */}
      <div className="add-homestay">
        <h3>Add / Edit Homestay</h3>
        <form onSubmit={handleAddHomestay}>
          <input
            type="text"
            placeholder="Homestay Name"
            value={newStay.name}
            onChange={(e) =>
              setNewStay({ ...newStay, name: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Location"
            value={newStay.location}
            onChange={(e) =>
              setNewStay({ ...newStay, location: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Price per Night (₹)"
            value={newStay.price}
            onChange={(e) =>
              setNewStay({ ...newStay, price: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Image URL"
            value={newStay.image}
            onChange={(e) =>
              setNewStay({ ...newStay, image: e.target.value })
            }
          />
          <button className="btn-primary" type="submit">
            {newStay.id ? "Update Homestay" : "Add Homestay"}
          </button>
        </form>
      </div>

      {/* Homestay List */}
      <div className="homestay-grid">
        {homestays.map((stay) => (
          <div key={stay.id} className="homestay-card">
            <img
              src={stay.image}
              alt={stay.name}
              onError={(e) =>
                (e.target.src =
                  "https://via.placeholder.com/300x200?text=No+Image")
              }
            />
            <h3>{stay.name}</h3>
            <p>📍 {stay.location}</p>
            <p>💰 ₹{stay.price} / night</p>
            <p>📅 Bookings: {stay.bookings}</p>
            <div className="card-buttons">
              <button
                className="btn-secondary"
                onClick={() => handleEdit(stay.id)}
              >
                Edit
              </button>
              <button
                className="btn-danger"
                onClick={() => handleDelete(stay.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Guest Interactions Section */}
      <div className="guest-section">
        <h3>💬 Guest Interactions</h3>
        <p>
          No messages yet. Guests will contact you directly through the
          platform.
        </p>
      </div>
    </div>
  );
}

export default HostDashboard;
