import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";

function Animals() {
  const [animals, setAnimals] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    axios.get("http://localhost:3001/animals")
      .then(res => setAnimals(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      width: "100%",
      minHeight: "100vh",
      padding: "32px 16px",
      boxSizing: "border-box",
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      flexDirection: "column",
      overflow: "auto"
    }}>

      <h1 style={{
        textAlign: "center",
        fontSize: "44px",
        fontWeight: "bold",
        color: "white",
        marginBottom: "12px",
        textShadow: "0 4px 14px rgba(0,0,0,0.25)",
        letterSpacing: "1.5px",
        animation: "fadeIn 0.8s ease-in"
      }}>
        {category ? `${category}` : "🐅 Zoo Animals 🦁"}
      </h1>

      <p style={{
        textAlign: "center",
        fontSize: "16px",
        color: "rgba(255, 255, 255, 0.9)",
        marginBottom: "28px",
        fontWeight: "500",
        letterSpacing: "0.5px"
      }}>
        {category ? `Explore our amazing ${category.toLowerCase()}` : "Explore Our amazing collection with tighter spacing"}
      </p>

      {/* SEARCH */}
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <input
          placeholder="🔍 Search animal by name..."
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "14px 24px",
            width: "280px",
            maxWidth: "100%",
            fontSize: "15px",
            borderRadius: "40px",
            border: "none",
            boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
            transition: "all 0.3s ease",
            fontWeight: "500",
            backgroundColor: "white"
          }}
          onFocus={(e) => {
            e.target.style.boxShadow = "0 15px 40px rgba(0,0,0,0.3)";
            e.target.style.transform = "scale(1.05)";
          }}
          onBlur={(e) => {
            e.target.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
            e.target.style.transform = "scale(1)";
          }}
        />
      </div>

      {/* CARDS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "24px",
        maxWidth: "1800px",
        margin: "0 auto"
      }}>
        {animals
          .filter(a => a.name.toLowerCase().includes(search.toLowerCase()) && (!category || a.category === category))
          .map(a => (

            <div key={a.id} style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
              transition: "all 0.3s ease",
              border: "2px solid transparent",
              overflow: "hidden"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 16px 35px rgba(0,0,0,0.18)";
              e.currentTarget.style.borderColor = "#1e90ff";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
              e.currentTarget.style.borderColor = "transparent";
            }}>

              {/* ✅ IMAGE LOGIC */}
              <div style={{
                width: "100%",
                aspectRatio: "1/1",
                overflow: "hidden",
                borderRadius: "14px",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <img
                  src={
                    a.image
                      ? `http://localhost:3001/uploads/${a.image}`
                      : "https://via.placeholder.com/400x400?text=No+Image"
                  }
                  alt={a.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "all 0.3s ease",
                    opacity: "0.95"
                  }}
                />
              </div>

              <h2 style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#1e90ff",
                marginBottom: "8px",
                letterSpacing: "0.4px"
              }}>
                {a.name}
              </h2>

              <p style={{
                fontSize: "15px",
                color: "#555",
                marginBottom: "6px",
                fontWeight: "500"
              }}>
                <strong>Type:</strong> {a.type}
              </p>

              <p style={{
                fontSize: "15px",
                color: "#555",
                marginBottom: "14px",
                fontWeight: "500"
              }}>
                <strong>Category:</strong> {a.category}
              </p>

              <button
                onClick={() => navigate(`/animals/${a.id}`)}
                style={{
                  width: "100%",
                  padding: "14px 22px",
                  background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "700",
                  boxShadow: "0 7px 18px rgba(30, 144, 255, 0.35)",
                  transition: "all 0.3s ease",
                  marginTop: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.8px"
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
                👀 View Details
              </button>

            </div>

          ))}
      </div>

      {category && (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={() => navigate(`/booking?category=${encodeURIComponent(category)}`)}
            style={{
              padding: "20px 40px",
              background: "linear-gradient(135deg, #ff6b6b 0%, #ff8c42 100%)",
              color: "white",
              border: "none",
              borderRadius: "16px",
              cursor: "pointer",
              fontSize: "20px",
              fontWeight: "700",
              boxShadow: "0 12px 30px rgba(255, 107, 107, 0.4)",
              transition: "all 0.3s ease",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-4px)";
              e.target.style.boxShadow = "0 18px 40px rgba(255, 107, 107, 0.6)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 12px 30px rgba(255, 107, 107, 0.4)";
            }}
          >
            🎟️ Book Ticket for {category}
          </button>
        </div>
      )}

    </div>
  );
}

export default Animals;