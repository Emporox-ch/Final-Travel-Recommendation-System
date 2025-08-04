import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const fetchMyBookings = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/v1/booking/${user._id}`);
      setBookings(res.data.data || []);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch your bookings.");
    }
  };

  const cancelBooking = async (id) => {
    const confirmCancel = window.confirm("Are you sure you want to cancel this booking?");
    if (!confirmCancel) return;

    try {
      const res = await axios.delete(`http://localhost:8000/api/v1/booking/${id}`);
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: "Cancelled" } : b))
      );
      setMessage("Booking cancelled successfully.");
    } catch (err) {
      console.error(err);
      setMessage("Failed to cancel booking.");
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchMyBookings();
    }
  }, [user]);

  return (
    <div style={{ padding: "100px" }}>
      <h2 style={{ color: "#FF8C00", fontWeight: "bold" }}>My Bookings</h2>
      {message && <p style={{ color: "green", fontWeight: "bold" }}>{message}</p>}

      {bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
          <thead>
            <tr style={{ backgroundColor: "#FF8C00", color: "white" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Tour</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Full Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Guests</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Phone</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Date</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.tourName}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.fullName}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.guestSize}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{b.phone}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {new Date(b.bookAt).toLocaleDateString()}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd", color: b.status === "Cancelled" ? "red" : "green" }}>
                  {b.status}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {b.status !== "Cancelled" ? (
                    <button
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#dc3545",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                      onClick={() => cancelBooking(b._id)}
                    >
                      Cancel
                    </button>
                  ) : (
                    <span style={{ color: "#999" }}>Cancelled</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyBookings;
