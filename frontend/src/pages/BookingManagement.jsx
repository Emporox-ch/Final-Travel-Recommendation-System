import React, { useEffect, useState } from "react";
import axios from "axios";

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/v1/booking");
      setBookings(res.data.data || []);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch bookings.");
    }
  };

  const deleteBooking = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/v1/booking/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      setMessage("Booking deleted successfully.");
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete booking.");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:8000/api/v1/booking/${id}`, { status });
      setMessage("Booking status updated.");
      fetchBookings(); // Refresh list after update
    } catch (err) {
      console.error(err);
      setMessage("Failed to update status.");
    }
  };

  const handleStatusChange = (id, value) => {
    setBookings((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, status: value } : b
      )
    );
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div>
      <h2 style={{ color: "#FF8C00", fontWeight: "bold", marginBottom: "20px" }}>
        Booking Management
      </h2>

      {message && (
        <p style={{ color: "green", fontWeight: "bold", marginBottom: "10px" }}>
          {message}
        </p>
      )}

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginBottom: "20px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#FF8C00", color: "white" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>User Email</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Tour Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Full Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Guests</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Phone</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Date</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.userEmail}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.tourName}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.fullName}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.guestSize}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.phone}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {new Date(b.bookAt).toLocaleDateString()}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  <select
                    value={b.status || "Pending"}
                    onChange={(e) => handleStatusChange(b._id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd", display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => updateStatus(b._id, b.status || "Pending")}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#007bff",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Update
                  </button>
                  <button
                    onClick={() => deleteBooking(b._id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#dc3545",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BookingManagement;
