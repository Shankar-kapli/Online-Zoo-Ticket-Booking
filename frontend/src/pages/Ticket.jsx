import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function Ticket() {
  const location = useLocation();
  const booking = location.state?.booking || {};
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    if (booking.animals) {
      const ids = Array.isArray(booking.animals)
        ? booking.animals.map(String)
        : String(booking.animals).split(",").map(item => item.trim()).filter(Boolean);

      if (ids.length > 0) {
        axios.get("http://localhost:3001/animals")
          .then(res => {
            const selected = res.data.filter(a => ids.includes(String(a.id)));
            setAnimals(selected);
          });
      }
    }
  }, [booking]);

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      width: "100%",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Poppins', sans-serif",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      <div style={{
        background: "white",
        borderRadius: "20px",
        padding: "50px 40px",
        width: "100%",
        maxWidth: "600px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "42px",
          fontWeight: "bold",
          color: "#1e90ff",
          marginBottom: "10px",
          letterSpacing: "1px"
        }}>
          🎟️ Your Ticket
        </h1>

        <p style={{
          fontSize: "14px",
          color: "#999",
          marginBottom: "35px"
        }}>
          Thank you for booking! Here are your details.
        </p>

        <div style={{
          textAlign: "left",
          marginBottom: "30px"
        }}>
          <p><strong>Name:</strong> {booking.name || "N/A"}</p>
          <p><strong>Number of Tickets:</strong> {booking.tickets || booking.people || "N/A"}</p>
          <p><strong>Date:</strong> {booking.date || "N/A"}</p>
          <p><strong>Category:</strong> {booking.category || "N/A"}</p>
          <p><strong>Price:</strong> {booking.price ? `₹${booking.price}` : "N/A"}</p>
        </div>

        <button
          onClick={() => window.print()}
          style={{
            width: "100%",
            padding: "16px 30px",
            background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "bold",
            boxShadow: "0 8px 20px rgba(30, 144, 255, 0.4)",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "1px"
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-3px)";
            e.target.style.boxShadow = "0 12px 30px rgba(30, 144, 255, 0.6)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 8px 20px rgba(30, 144, 255, 0.4)";
          }}
        >
          🖨️ Print Ticket
        </button>
      </div>
    </div>
  );
}

export default Ticket;