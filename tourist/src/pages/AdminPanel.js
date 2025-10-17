// src/pages/AdminPanel.js
import React from "react";
import { users, bookings } from "../api/api";
import "../App.css";

function AdminPanel() {
  return (
    <div style={{ padding: 24 }}>
      <h2>Admin Panel</h2>
      <p>Overview of users and bookings (mock data)</p>

      <section style={{ marginTop: 20 }}>
        <h3>Users</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left" }}>
              <th style={{ padding: 8 }}>ID</th>
              <th style={{ padding: 8 }}>Username</th>
              <th style={{ padding: 8 }}>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={{ padding: 8 }}>{u.id}</td>
                <td style={{ padding: 8 }}>{u.username}</td>
                <td style={{ padding: 8 }}>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>Bookings</h3>
        <ul>
          {bookings.map(b => (
            <li key={b.id}>Booking {b.id}: guest {b.guestName} - homestay {b.homestayId} - status {b.status}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AdminPanel;
