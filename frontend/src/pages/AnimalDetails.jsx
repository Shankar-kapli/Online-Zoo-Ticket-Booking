import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function AnimalDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      navigate("/animals");
      return;
    }

    axios.get("http://localhost:3001/animals")
      .then(res => {
        const found = res.data.find(item => String(item.id) === String(id));
        setAnimal(found || null);
      })
      .catch(() => setAnimal(null))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Poppins', sans-serif" }}>
        <p style={{ fontSize: "18px", color: "#333" }}>Loading animal details...</p>
      </div>
    );
  }

  if (!animal) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Poppins', sans-serif", padding: "24px", boxSizing: "border-box" }}>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: "#1e90ff", marginBottom: "14px" }}>Animal not found</h2>
          <button
            onClick={() => navigate("/animals")}
            style={{
              padding: "14px 26px",
              background: "#1e90ff",
              color: "white",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "700"
            }}
          >
            Back to Animal List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      minHeight: "100vh",
      padding: "32px 16px",
      boxSizing: "border-box",
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{
        maxWidth: "1000px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "28px",
        alignItems: "start"
      }}>
        <div style={{
          background: "white",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 22px 60px rgba(0,0,0,0.15)",
          aspectRatio: "1/1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <img
            src={animal.image ? `http://localhost:3001/uploads/${animal.image}` : "https://via.placeholder.com/600x600?text=Animal+Image"}
            alt={animal.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div style={{
          background: "rgba(255,255,255,0.95)",
          borderRadius: "24px",
          padding: "32px",
          boxShadow: "0 18px 50px rgba(0,0,0,0.1)"
        }}>
          <button
            onClick={() => navigate("/animals")}
            style={{
              marginBottom: "20px",
              padding: "10px 16px",
              borderRadius: "999px",
              border: "none",
              background: "rgba(30,144,255,0.12)",
              color: "#1e90ff",
              cursor: "pointer",
              fontWeight: "700"
            }}
          >
            ← Back to Animal List
          </button>

          <h1 style={{ fontSize: "46px", margin: "0 0 16px", color: "#0f3c83" }}>{animal.name}</h1>
          <p style={{ margin: "0 0 24px", color: "#555", lineHeight: "1.8", fontSize: "17px" }}>
            {animal.description || `A beautiful ${animal.category || "animal"} in our zoo with a gentle temperament and amazing presence.`}
          </p>

          <div style={{ display: "grid", gap: "14px", marginBottom: "28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#444" }}>
              <span style={{ fontWeight: "700" }}>Type:</span>
              <span>{animal.type || "Unknown"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#444" }}>
              <span style={{ fontWeight: "700" }}>Category:</span>
              <span>{animal.category || "General"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#444" }}>
              <span style={{ fontWeight: "700" }}>Age:</span>
              <span>{animal.age || "N/A"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#444" }}>
              <span style={{ fontWeight: "700" }}>Price:</span>
              <span>{animal.price ? `₹${animal.price}` : "Not available"}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AnimalDetails;