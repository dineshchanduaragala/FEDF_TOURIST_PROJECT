// src/pages/GuideDashboard.js
import React from "react";
import { bookings } from "../api/api";
import "../App.css";

function GuideDashboard({ username }) {
  // find bookings assigned to this guide (mock by guide id -> we can't map username->id here easily)
  // For demo, we'll show bookings where guideId exists and show counts.
  const myBookings = bookings.filter(b => b.guideId);
  const totalAssigned = myBookings.length;
  return (
    <div style={{ padding: 24 }}>
      <h2>Guide Dashboard</h2>
      <p>Welcome, {username || "Guide"} — here's your summary.</p>

      <div style={{ marginTop: 20 }}>
        <h3>Assigned Bookings</h3>
        <p>Total assigned bookings: <strong>{totalAssigned}</strong></p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 12 }}>
          {myBookings.map(b => (
            <div key={b.id} style={{ background: "#fff", padding: 12, borderRadius: 10, boxShadow: "0 4px 10px rgba(0,0,0,0.08)" }}>
              <p><strong>Booking ID:</strong> {b.id}</p>
              <p><strong>Guest:</strong> {b.guestName}</p>
              <p><strong>Homestay ID:</strong> {b.homestayId}</p>
              <p><strong>Nights:</strong> {b.nights}</p>
              <p><strong>Status:</strong> {b.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GuideDashboard;
