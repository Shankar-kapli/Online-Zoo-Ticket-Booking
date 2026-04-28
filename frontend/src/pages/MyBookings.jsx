import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [animals, setAnimals] = useState([]);
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("zooUser") || "null");

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    Promise.all([
      axios.get("http://localhost:3001/animals"),
      axios.get("http://localhost:3001/booking")
    ])
      .then(([animalsRes, bookingsRes]) => {
        setAnimals(animalsRes.data);
        const filtered = bookingsRes.data.filter(
          booking => booking.name === currentUser.name || booking.name === currentUser.username
        );
        setBookings(filtered.reverse());
      })
      .catch(() => {
        setBookings([]);
      });
  }, [currentUser, navigate]);

  const getAnimalNames = (idString) => {
    if (!idString) return ["Unknown"];
    const ids = String(idString).split(",").map(id => id.trim()).filter(Boolean);
    return ids.map(id => {
      const found = animals.find(a => String(a.id) === id);
      return found ? found.name : "Unknown";
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      padding: "32px 18px",
      boxSizing: "border-box",
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ marginBottom: "28px", color: "white" }}>
          <h1 style={{ fontSize: "42px", margin: 0 }}>My Bookings</h1>
          <p style={{ fontSize: "17px", marginTop: "10px", opacity: 0.92 }}>
            Review the tickets you booked, the animal names, visit date, and number of tickets.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div style={{
            background: "rgba(255,255,255,0.9)",
            borderRadius: "24px",
            padding: "40px",
            textAlign: "center",
            boxShadow: "0 18px 44px rgba(0,0,0,0.12)"
          }}>
            <h2 style={{ color: "#1e90ff", marginBottom: "14px" }}>No bookings found</h2>
            <p style={{ color: "#555" }}>
              You haven't booked any tickets yet. Visit the animal list and choose a favorite to book.
            </p>
            <button
              onClick={() => navigate("/animals")}
              style={{
                marginTop: "22px",
                padding: "14px 24px",
                borderRadius: "12px",
                border: "none",
                background: "#1e90ff",
                color: "white",
                fontWeight: "700",
                cursor: "pointer"
              }}
            >
              Browse Animals
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {bookings.map((booking, index) => (
              <div key={index} style={{
                background: "rgba(255,255,255,0.95)",
                borderRadius: "22px",
                padding: "28px",
                boxShadow: "0 16px 40px rgba(0,0,0,0.1)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "14px" }}>
                  <div>
                    <h3 style={{ margin: 0, color: "#0f3c83" }}>{booking.category || "Unknown Category"}</h3>
                    <p style={{ margin: "8px 0 0", color: "#555" }}>Zoo Visit</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ margin: 0, color: "#888" }}>Date</p>
                    <strong style={{ fontSize: "18px", color: "#1e90ff" }}>{booking.date || "N/A"}</strong>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px", marginTop: "24px" }}>
                  <div style={{ background: "#eef7ff", borderRadius: "16px", padding: "18px" }}>
                    <p style={{ margin: 0, color: "#555" }}>Tickets</p>
                    <strong style={{ fontSize: "22px", color: "#0f3c83" }}>{booking.people || booking.tickets || "0"}</strong>
                  </div>
                  <div style={{ background: "#eef7ff", borderRadius: "16px", padding: "18px" }}>
                    <p style={{ margin: 0, color: "#555" }}>Price</p>
                    <strong style={{ fontSize: "22px", color: "#0f3c83" }}>{booking.price ? `₹${booking.price}` : "N/A"}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;