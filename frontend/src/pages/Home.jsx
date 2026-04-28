import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const [animals, setAnimals] = useState([]);

  const categories = [
    { name: "Wild Animals", icon: "🐅", description: "Experience the thrill of wild creatures" },
    { name: "Domestic Animals", icon: "🐄", description: "Friendly farm and pet animals" },
    { name: "Birds", icon: "🦅", description: "Winged wonders of the sky" },
    { name: "Aquatic Animals", icon: "🐠", description: "Underwater life and marine creatures" },
    { name: "Reptiles", icon: "🐍", description: "Scaly reptiles and fascinating species" },
    { name: "Amphibians", icon: "🐸", description: "Frogs, toads, and amphibian friends" }
  ];

  useEffect(() => {
    axios.get("http://localhost:3001/animals")
      .then(res => setAnimals(res.data))
      .catch(() => {});
  }, []);

  const getCategoryAnimals = (category) => {
    return animals.filter(a => a.category === category).slice(0, 3);
  };

  const allImages = animals.slice(0, 12).map(a =>
    a.image ? `http://localhost:3001/uploads/${a.image}` : null
  ).filter(Boolean);

  return (
    <div style={{
      position: "relative",
      minHeight: "100vh",
      padding: "32px 16px",
      boxSizing: "border-box",
      fontFamily: "'Poppins', sans-serif",
      overflow: "hidden",
      background: "#0a0a0a"
    }}>

      {/* Background animal images collage */}
      <div style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
        zIndex: 0
      }}>
        {allImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.4) saturate(0.7)"
            }}
          />
        ))}
      </div>

      {/* Dark overlay blend */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.65) 100%)",
        zIndex: 1
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{
          textAlign: "center",
          fontSize: "52px",
          fontWeight: "bold",
          color: "white",
          marginBottom: "12px",
          textShadow: "0 2px 20px rgba(0,0,0,0.8)"
        }}>
          Welcome to Zoo Explorer
        </h1>
        <p style={{
          textAlign: "center",
          fontSize: "18px",
          color: "rgba(255,255,255,0.85)",
          marginBottom: "40px",
          textShadow: "0 1px 8px rgba(0,0,0,0.6)"
        }}>
          Discover amazing animals by category. Choose your adventure!
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "24px"
        }}>
          {categories.map(cat => {
            const catAnimals = getCategoryAnimals(cat.name);
            return (
              <div
                key={cat.name}
                onClick={() => navigate(`/animals?category=${encodeURIComponent(cat.name)}`)}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "20px",
                  padding: "28px",
                  textAlign: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.22)";
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.4)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.2)";
                }}
              >
                <div style={{ fontSize: "56px", marginBottom: "12px" }}>{cat.icon}</div>
                <h2 style={{
                  fontSize: "22px",
                  color: "white",
                  marginBottom: "10px",
                  fontWeight: "600",
                  textShadow: "0 1px 6px rgba(0,0,0,0.4)"
                }}>
                  {cat.name}
                </h2>
                <p style={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: "15px",
                  marginBottom: "16px"
                }}>
                  {cat.description}
                </p>

                {catAnimals.length > 0 && (
                  <div style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginBottom: "14px"
                  }}>
                    {catAnimals.map(animal => (
                      <img
                        key={animal.id}
                        src={animal.image ? `http://localhost:3001/uploads/${animal.image}` : "https://via.placeholder.com/50x50?text=?"}
                        alt={animal.name}
                        style={{
                          width: "54px",
                          height: "54px",
                          borderRadius: "10px",
                          objectFit: "cover",
                          border: "2px solid rgba(255,255,255,0.5)"
                        }}
                      />
                    ))}
                  </div>
                )}

                <p style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "13px",
                  margin: 0
                }}>
                  {catAnimals.length} animals available
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Home;