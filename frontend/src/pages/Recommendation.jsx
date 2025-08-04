import React, { useEffect, useState, useContext, useMemo } from "react";
import CommonServices from "../shared/CommonServices";
import TourCard from "../shared/TourCard";
import { Col, Container, Row } from "reactstrap";
import axios from "axios";
import { BASE_URL } from "../utilis/config";
import { AuthContext } from "../context/AuthContext";

const Recommendation = () => {
  const { user } = useContext(AuthContext);
  const [preferences, setPreferences] = useState({
    city: "",
    minPrice: "",
    maxPrice: "",
    maxGroupSize: "",
    featuredOnly: false,
  });
  const [allTours, setAllTours] = useState([]);
  const [recommendedTours, setRecommendedTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // 🚀 Fetch all paginated tours
  const fetchAllTours = async () => {
    let page = 0;
    const collectedTours = [];
    try {
      while (true) {
        const res = await axios.get(`${BASE_URL}/tours?page=${page}`);
        const data = res.data?.data || [];
        if (data.length === 0) break;

        collectedTours.push(...data);
        page++;
      }
      setAllTours(collectedTours);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch tours", err);
      setError("Failed to fetch tours");
    } finally {
      setLoading(false);
    }
  };

  const fetchPreferences = async () => {
    if (!user?._id) return;
    try {
      const res = await axios.get(`${BASE_URL}/preference/${user._id}`);
      if (res.data?.data) {
        setPreferences(res.data.data);
      }
    } catch (err) {
      console.error("Failed to fetch preferences", err);
    }
  };

  const calculateRecommendations = useMemo(() => {
    return (tours, prefs) => {
      if (!tours || tours.length === 0) return [];

      return tours
        .map(tour => {
          let score = 0;

          if (prefs.city && tour.city.toLowerCase().includes(prefs.city.toLowerCase())) {
            score += 50;
          }

          const minPrice = prefs.minPrice ? parseFloat(prefs.minPrice) : 0;
          const maxPrice = prefs.maxPrice ? parseFloat(prefs.maxPrice) : Infinity;
          if (tour.price >= minPrice && tour.price <= maxPrice) {
            score += 30;
          } else {
            score -= 15;
          }

          if (prefs.maxGroupSize && tour.maxGroupSize <= parseInt(prefs.maxGroupSize)) {
            score += 20;
          } else if (prefs.maxGroupSize && tour.maxGroupSize > parseInt(prefs.maxGroupSize)) {
            score -= 10;
          }

          if (prefs.featuredOnly && tour.featured) {
            score += 20;
          } else if (prefs.featuredOnly && !tour.featured) {
            score -= 25;
          }

          return { ...tour, score };
        })
        .sort((a, b) => b.score - a.score)
        .filter(tour => tour.score > 0);
    };
  }, []);

  useEffect(() => {
    fetchAllTours();
    if (user?._id) {
      fetchPreferences();
    }
  }, [user]);

  useEffect(() => {
    const recommendations = calculateRecommendations(allTours, preferences);
    setRecommendedTours(recommendations);
  }, [allTours, preferences, calculateRecommendations]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPreferences(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?._id) {
      alert("Please login first.");
      return;
    }

    try {
      await axios.post(`${BASE_URL}/preference`, {
        user: user._id,
        preferences,
      });
      await fetchPreferences();
      setIsFormOpen(false);
    } catch (err) {
      console.error("Error saving preferences:", err);
    }
  };

  const handleResetFilters = () => {
    setPreferences({
      city: "",
      minPrice: "",
      maxPrice: "",
      maxGroupSize: "",
      featuredOnly: false,
    });
  };

  return (
    <>
      <CommonServices title="Recommended places for you" />
      <section className="pt-0 mt-5">
        <Container>
          {loading && <h4 className="text-center pt-5">Loading tours...</h4>}
          {error && <h4 className="text-center pt-5">{error}</h4>}

          {!loading && !error && (
            <>
              <div style={{ textAlign: "center", margin: "2rem 0" }}>
                <button
                  onClick={() => setIsFormOpen(!isFormOpen)}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: isFormOpen ? "#b7791f" : "#f6ad55",
                    color: "white",
                    border: "none",
                    borderRadius: "999px",
                    cursor: "pointer",
                    marginBottom: "1rem",
                  }}
                >
                  {isFormOpen ? "Hide Filters" : "Show Filters"}
                </button>
              </div>

              {isFormOpen && (
                <form
                  onSubmit={handleSubmit}
                  style={{
                    padding: "20px",
                    backgroundColor: "#fffbea",
                    border: "1px solid #fcd34d",
                    borderRadius: "12px",
                    marginBottom: "2rem",
                  }}
                >
                  <h3 style={{ color: "#b7791f", borderBottom: "1px solid #fcd34d", paddingBottom: "8px", marginBottom: "16px" }}>
                    Filter Tours
                  </h3>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    <div style={{ flex: "1" }}>
                      <label style={{ display: "block", marginBottom: "4px", color: "#975a16" }}>City</label>
                      <input
                        type="text"
                        name="city"
                        value={preferences.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        style={{ width: "100%", padding: "10px", border: "1px solid #fcd34d", borderRadius: "8px" }}
                      />
                    </div>

                    <div style={{ flex: "1" }}>
                      <label style={{ display: "block", marginBottom: "4px", color: "#975a16" }}>Price Range ($)</label>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <input
                          type="number"
                          name="minPrice"
                          value={preferences.minPrice}
                          onChange={handleChange}
                          placeholder="Min"
                          style={{ flex: 1, padding: "10px", border: "1px solid #fcd34d", borderRadius: "8px" }}
                        />
                        <input
                          type="number"
                          name="maxPrice"
                          value={preferences.maxPrice}
                          onChange={handleChange}
                          placeholder="Max"
                          style={{ flex: 1, padding: "10px", border: "1px solid #fcd34d", borderRadius: "8px" }}
                        />
                      </div>
                    </div>

                    <div style={{ flex: "1" }}>
                      <label style={{ display: "block", marginBottom: "4px", color: "#975a16" }}>Max Group Size</label>
                      <input
                        type="number"
                        name="maxGroupSize"
                        value={preferences.maxGroupSize}
                        onChange={handleChange}
                        placeholder="Group size"
                        style={{ width: "100%", padding: "10px", border: "1px solid #fcd34d", borderRadius: "8px" }}
                      />
                    </div>

                    <div style={{ flex: "1", display: "flex", alignItems: "center" }}>
                      <input
                        type="checkbox"
                        name="featuredOnly"
                        id="featuredOnly"
                        checked={preferences.featuredOnly}
                        onChange={handleChange}
                        style={{ width: "20px", height: "20px", marginRight: "10px" }}
                      />
                      <label htmlFor="featuredOnly" style={{ color: "#975a16" }}>Featured Only</label>
                    </div>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      style={{
                        padding: "10px 20px",
                        border: "1px solid #f6ad55",
                        color: "#b7791f",
                        backgroundColor: "#fff",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Reset
                    </button>
                    <button
                      type="submit"
                      style={{
                        padding: "10px 20px",
                        backgroundColor: "#f6ad55",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Apply Filters
                    </button>
                  </div>
                </form>
              )}

              <Row>
                {recommendedTours.length > 0 ? (
                  recommendedTours.map(tour => (
                    <Col lg="3" className="mb-4" key={tour._id}>
                      <TourCard tour={tour} />
                    </Col>
                  ))
                ) : (
                  <Col lg="12" className="text-center pt-4">
                    <h5>No recommended tours found based on your preferences.</h5>
                  </Col>
                )}
              </Row>
            </>
          )}
        </Container>
      </section>
    </>
  );
};

export default Recommendation;
