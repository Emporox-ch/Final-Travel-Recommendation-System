import React, { useState, useEffect } from "react";
import axios from "axios";
import BookingManagement from "./BookingManagement";

const API_BASE = "http://localhost:8000/api/v1";

const Admin = () => {
  const [tours, setTours] = useState([]);
  const [tourCount, setTourCount] = useState(0);
  const [form, setForm] = useState({
    title: "",
    city: "",
    address: "",
    photo: null,
    desc: "",
    price: "",
    maxGroupSize: "",
    featured: false,
  });
  const [message, setMessage] = useState("");
  const [editingTourId, setEditingTourId] = useState(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminCode, setAdminCode] = useState("");
  const [render, setRender] = useState("dash");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  useEffect(() => {
    if (isAuthenticated) {
      fetchTours(0);
      fetchTourCount();
    }
  }, [isAuthenticated]);

  const fetchTours = async (newPage) => {
    try {
      const res = await axios.get(`${API_BASE}/tours?page=${newPage}`);
      if (newPage === 0) {
        setTours(res.data.data);
      } else {
        setTours((prev) => [...prev, ...res.data.data]);
      }
      setPage(newPage);
      setHasMore(res.data.data.length > 0);
    } catch (err) {
      console.error("Failed to fetch tours", err);
    }
  };

  const fetchTourCount = async () => {
    try {
      const res = await axios.get(`${API_BASE}/tours/count`);
      setTourCount(res.data.count);
    } catch (err) {
      console.error("Failed to fetch tour count", err);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      city: "",
      address: "",
      photo: null,
      desc: "",
      price: "",
      maxGroupSize: "",
      featured: false,
    });
    setEditingTourId(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== null)
          formData.append(
            key,
            key === "price" || key === "maxGroupSize" ? Number(value) : value
          );
      });

      if (editingTourId) {
        await axios.put(`${API_BASE}/tours/${editingTourId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Tour updated successfully!");
      } else {
        await axios.post(`${API_BASE}/tours`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Tour created successfully!");
      }

      resetForm();
      fetchTours(0);
      fetchTourCount();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error submitting form.");
    }
  };

  const handleEdit = (tour) => {
    setEditingTourId(tour._id);
    setForm({
      title: tour.title,
      city: tour.city,
      address: tour.address,
      photo: null,
      desc: tour.desc,
      price: tour.price,
      maxGroupSize: tour.maxGroupSize,
      featured: tour.featured,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this tour?")) return;
    try {
      await axios.delete(`${API_BASE}/tours/${id}`);
      setMessage("Tour deleted successfully.");
      fetchTours(0);
      fetchTourCount();
    } catch {
      setMessage("Failed to delete tour.");
    }
  };

  const handleAdminLogin = () => {
    if (email == "amrit@email.com" && password =="123456") {
      setIsAuthenticated(true);
    } else {
      alert("Incorrect Admin Code");
    }
  };

  if (!isAuthenticated) {
    return (
      <div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    width: "100vw",
    position: "absolute",
    top: "0",
    zIndex: "100",
    backgroundColor: "#f8f9fa",
    backgroundImage: "linear-gradient(to bottom right, #f8f9fa, #e9ecef)"
  }}
>
  <div
    style={{
      background: "white",
      padding: "40px 50px",
      borderRadius: "12px",
      boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
      textAlign: "center",
      width: "420px",
      border: "1px solid rgba(0,0,0,0.05)"
    }}
  >
    <div style={{ marginBottom: "30px" }}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: "15px" }}>
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="#4A6CF7"/>
        <path d="M12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16Z" fill="#4A6CF7"/>
        <path d="M12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z" fill="#4A6CF7"/>
      </svg>
      <h2 style={{ 
        color: "#2d3748", 
        marginBottom: "8px",
        fontSize: "24px",
        fontWeight: "600"
      }}>
        Admin Portal
      </h2>
      <p style={{ 
        color: "#718096",
        fontSize: "14px",
        margin: "0"
      }}>
        Secure access for administrators
      </p>
    </div>
    
    <div style={{ marginBottom: "20px", textAlign: "left" }}>
      <label style={{
        display: "block",
        marginBottom: "8px",
        fontSize: "14px",
        color: "#4a5568",
        fontWeight: "500"
      }}>
        Email Address
      </label>
      <input
        type="email"
        placeholder="admin@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: "12px 16px",
          fontSize: "14px",
          width: "100%",
          marginBottom: "20px",
          border: "1px solid #e2e8f0",
          borderRadius: "6px",
          transition: "border 0.2s",
          outline: "none"
        }}
        onFocus={(e) => e.target.style.border = "1px solid #4A6CF7"}
        onBlur={(e) => e.target.style.border = "1px solid #e2e8f0"}
      />
      
      <label style={{
        display: "block",
        marginBottom: "8px",
        fontSize: "14px",
        color: "#4a5568",
        fontWeight: "500"
      }}>
        Password
      </label>
      <input
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "12px 16px",
          fontSize: "14px",
          width: "100%",
          marginBottom: "24px",
          border: "1px solid #e2e8f0",
          borderRadius: "6px",
          transition: "border 0.2s",
          outline: "none"
        }}
        onFocus={(e) => e.target.style.border = "1px solid #4A6CF7"}
        onBlur={(e) => e.target.style.border = "1px solid #e2e8f0"}
      />
      
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px"
      }}>
        
        
      </div>
    </div>
    
    <button
      onClick={handleAdminLogin}
      style={{
        padding: "12px 24px",
        fontSize: "15px",
        backgroundColor: "#4A6CF7",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        width: "100%",
        transition: "all 0.3s",
        fontWeight: "500",
        boxShadow: "0 2px 6px rgba(74, 108, 247, 0.3)"
      }}
      onMouseOver={(e) => {
        e.target.style.backgroundColor = "#3A5BD9";
        e.target.style.boxShadow = "0 4px 8px rgba(74, 108, 247, 0.4)";
      }}
      onMouseOut={(e) => {
        e.target.style.backgroundColor = "#4A6CF7";
        e.target.style.boxShadow = "0 2px 6px rgba(74, 108, 247, 0.3)";
      }}
    >
      Sign In
    </button>
    
    <p style={{ 
      color: "#718096",
      fontSize: "13px",
      marginTop: "24px",
      marginBottom: "0"
    }}>
      © 2023 Admin Portal. All rights reserved.
    </p>
  </div>
</div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "98vw",
        zIndex: "100",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        position: "absolute",
        top: "0",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "250px",
          background: "#2c3e50",
          color: "white",
          padding: "20px",
          boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            paddingBottom: "20px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            marginBottom: "30px",
          }}
        >
          <h2
            style={{
              color: "#FFD700",
              marginBottom: "5px",
              fontSize: "22px",
            }}
          >
            Tour Admin
          </h2>
          <p
            style={{
              color: "#bbb",
              fontSize: "14px",
              margin: 0,
            }}
          >
            Management Panel
          </p>
        </div>

        <div
          style={{
            background: "#FFD700",
            color: "#2c3e50",
            padding: "15px",
            borderRadius: "5px",
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "12px", fontWeight: "bold" }}>
            TOTAL TOURS LOADED
          </div>
          <div style={{ fontSize: "28px", fontWeight: "bold" }}>
            {tours.length}
          </div>
        </div>

        <nav>
          <div style={{ listStyle: "none", padding: 0 }}>
            <button
              style={{
                marginBottom: "15px",
                padding: "10px",
                width: "100%",
                borderRadius: "5px",
                background: "#FFD700",
              }}
              onClick={() => setRender("dash")}
            >
              <span style={{ marginLeft: "10px" }}>Dashboard</span>
            </button>
          </div>
          <div style={{ listStyle: "none", padding: 0 }}>
            <button
              style={{
                marginBottom: "15px",
                padding: "10px",
                width: "100%",
                borderRadius: "5px",
                background: "#FFD700",
              }}
              onClick={() => setRender("book")}
            >
              <span style={{ marginLeft: "10px" }}>Booking</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      {render == "dash" ? (
        <main
          style={{
            flex: 1,
            padding: "30px",
            background: "#f9f9f9",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              marginBottom: "30px",
            }}
          >
            <h1
              style={{
                color: "#2c3e50",
                marginBottom: "25px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{editingTourId ? "Edit Tour" : "Create New Tour"}</span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#7f8c8d",
                  fontWeight: "normal",
                }}
              >
                {tours.length} tours loaded
              </span>
            </h1>

            {message && (
              <div
                style={{
                  padding: "15px",
                  background: message.includes("success")
                    ? "#e8f5e9"
                    : "#ffebee",
                  color: message.includes("success") ? "#2e7d32" : "#c62828",
                  borderRadius: "5px",
                  marginBottom: "20px",
                  borderLeft: `4px solid ${
                    message.includes("success") ? "#4caf50" : "#f44336"
                  }`,
                }}
              >
                {message}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              style={{ display: "grid", gap: "20px" }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "20px",
                }}
              >
                {["title", "city", "address", "price", "maxGroupSize"].map(
                  (field) => (
                    <div key={field}>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "8px",
                          color: "#7f8c8d",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <input
                        type={
                          field === "price" || field === "maxGroupSize"
                            ? "number"
                            : "text"
                        }
                        name={field}
                        value={form[field]}
                        onChange={handleChange}
                        placeholder={`Enter ${field}`}
                        required
                        style={{
                          padding: "12px",
                          borderRadius: "5px",
                          border: "1px solid #ddd",
                          width: "100%",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  )
                )}
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    color: "#7f8c8d",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Description
                </label>
                <textarea
                  name="desc"
                  value={form.desc}
                  onChange={handleChange}
                  placeholder="Enter description"
                  required
                  rows="4"
                  style={{
                    padding: "12px",
                    borderRadius: "5px",
                    border: "1px solid #ddd",
                    width: "100%",
                    boxSizing: "border-box",
                    resize: "vertical",
                  }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "20px",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      color: "#7f8c8d",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    Tour Photo
                  </label>
                  <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    onChange={handleChange}
                    style={{ width: "100%" }}
                  />
                </div>

                <div style={{ display: "flex", alignItems: "center" }}>
                  <input
                    type="checkbox"
                    name="featured"
                    id="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    style={{ marginRight: "10px" }}
                  />
                  <label htmlFor="featured" style={{ color: "#7f8c8d" }}>
                    Featured Tour
                  </label>
                </div>
              </div>

              <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
                <button
                  type="submit"
                  style={{
                    padding: "12px 24px",
                    backgroundColor: "#FFD700",
                    color: "#2c3e50",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    transition: "background-color 0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = "#FFC600")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = "#FFD700")
                  }
                >
                  {editingTourId ? "Update Tour" : "Create Tour"}
                </button>

                {editingTourId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    style={{
                      padding: "12px 24px",
                      backgroundColor: "#e0e0e0",
                      color: "#2c3e50",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      transition: "background-color 0.3s",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.backgroundColor = "#d5d5d5")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.backgroundColor = "#e0e0e0")
                    }
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h2
              style={{
                color: "#2c3e50",
                marginBottom: "25px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>Tour List</span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#7f8c8d",
                  fontWeight: "normal",
                }}
              >
                Showing {tours.length} of {tourCount} tours
              </span>
            </h2>

            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  borderSpacing: 0,
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "#FFD700",
                      color: "#2c3e50",
                    }}
                  >
                    <th
                      style={{
                        padding: "12px 15px",
                        textAlign: "left",
                        fontWeight: "600",
                      }}
                    >
                      Title
                    </th>
                    <th
                      style={{
                        padding: "12px 15px",
                        textAlign: "left",
                        fontWeight: "600",
                      }}
                    >
                      City
                    </th>
                    <th
                      style={{
                        padding: "12px 15px",
                        textAlign: "left",
                        fontWeight: "600",
                      }}
                    >
                      Price
                    </th>
                    <th
                      style={{
                        padding: "12px 15px",
                        textAlign: "left",
                        fontWeight: "600",
                      }}
                    >
                      Featured
                    </th>
                    <th
                      style={{
                        padding: "12px 15px",
                        textAlign: "right",
                        fontWeight: "600",
                      }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tours.map((tour) => (
                    <tr
                      key={tour._id}
                      style={{
                        borderBottom: "1px solid #eee",
                        transition: "background-color 0.2s",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.backgroundColor = "#f9f9f9")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <td style={{ padding: "12px 15px" }}>{tour.title}</td>
                      <td style={{ padding: "12px 15px" }}>{tour.city}</td>
                      <td style={{ padding: "12px 15px" }}>Rs.{tour.price}</td>
                      <td style={{ padding: "12px 15px" }}>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "4px 8px",
                            borderRadius: "12px",
                            background: tour.featured ? "#e8f5e9" : "#f5f5f5",
                            color: tour.featured ? "#2e7d32" : "#757575",
                            fontSize: "12px",
                            fontWeight: "500",
                          }}
                        >
                          {tour.featured ? "Yes" : "No"}
                        </span>
                      </td>
                      <td style={{ padding: "12px 15px", textAlign: "right" }}>
                        <button
                          onClick={() => handleEdit(tour)}
                          style={{
                            padding: "6px 12px",
                            marginRight: "8px",
                            background: "#3498db",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "13px",
                            transition: "background-color 0.2s",
                          }}
                          onMouseOver={(e) =>
                            (e.target.style.backgroundColor = "#2980b9")
                          }
                          onMouseOut={(e) =>
                            (e.target.style.backgroundColor = "#3498db")
                          }
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(tour._id)}
                          style={{
                            padding: "6px 12px",
                            background: "#e74c3c",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "13px",
                            transition: "background-color 0.2s",
                          }}
                          onMouseOver={(e) =>
                            (e.target.style.backgroundColor = "#c0392b")
                          }
                          onMouseOut={(e) =>
                            (e.target.style.backgroundColor = "#e74c3c")
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {hasMore && (
              <div style={{ textAlign: "center", marginTop: "25px" }}>
                <button
                  onClick={() => fetchTours(page + 1)}
                  style={{
                    padding: "10px 20px",
                    background: "#FFD700",
                    color: "#2c3e50",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "500",
                    transition: "background-color 0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = "#FFC600")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = "#FFD700")
                  }
                >
                  Load More Tours
                </button>
              </div>
            )}
          </div>
        </main>
      ) : (
        <main
          style={{
            flex: 1,
            padding: "30px",
            background: "#f9f9f9",
          }}
        >
          <BookingManagement />
          </main>
      )}
    </div>
  );
};

export default Admin;
