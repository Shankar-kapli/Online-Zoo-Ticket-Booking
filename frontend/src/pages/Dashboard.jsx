import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const [animalsCount, setAnimalsCount] = useState(0);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("zooUser");
    if (!stored) {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(stored);
    setUser(parsedUser);

    axios.get("http://localhost:3001/animals")
      .then(res => setAnimalsCount(res.data.length))
      .catch(() => setAnimalsCount(0));
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("zooUser");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      width: "100%",
      minHeight: "100vh",
      padding: "32px 16px",
      boxSizing: "border-box",
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      justifyContent: "center"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "1100px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px"
      }}>
        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 18px 50px rgba(0,0,0,0.14)",
          minHeight: "320px"
        }}>
          <h1 style={{
            fontSize: "34px",
            marginBottom: "12px",
            color: "#1e90ff"
          }}>
            Welcome, {user.name || user.username}!
          </h1>
          <p style={{ fontSize: "16px", color: "#555", lineHeight: "1.7" }}>
            You've successfully logged in. This dashboard helps you track your zoo visits and explore available animals.
          </p>

          <div style={{
            marginTop: "28px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px"
          }}>
            <div style={{
              background: "#f7fbff",
              borderRadius: "16px",
              padding: "18px"
            }}>
              <p style={{ margin: "0 0 6px", color: "#777" }}>Username</p>
              <strong style={{ fontSize: "20px", color: "#1e90ff" }}>{user.username}</strong>
            </div>

            <div style={{
              background: "#f7fbff",
              borderRadius: "16px",
              padding: "18px"
            }}>
              <p style={{ margin: "0 0 6px", color: "#777" }}>Role</p>
              <strong style={{ fontSize: "20px", color: "#1e90ff" }}>{user.role || "user"}</strong>
            </div>
          </div>

          <button
            onClick={logout}
            style={{
              marginTop: "28px",
              width: "100%",
              padding: "14px 20px",
              borderRadius: "14px",
              border: "none",
              background: "#ff4d6d",
              color: "white",
              fontWeight: "700",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
          >
            Logout
          </button>
        </div>

        <div style={{
          background: "rgba(255,255,255,0.9)",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 18px 50px rgba(0,0,0,0.08)",
          minHeight: "320px"
        }}>
          <h2 style={{ fontSize: "30px", marginBottom: "18px", color: "#1e90ff" }}>
            Your Zoo Snapshot
          </h2>
          <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ padding: "18px", borderRadius: "16px", background: "#eef7ff" }}>
              <p style={{ margin: 0, color: "#555" }}>Total animals available</p>
              <strong style={{ fontSize: "28px", color: "#0f3c83" }}>{animalsCount}</strong>
            </div>
            <div style={{ padding: "18px", borderRadius: "16px", background: "#eef7ff" }}>
              <p style={{ margin: 0, color: "#555" }}>Next action</p>
              <strong style={{ fontSize: "18px", color: "#0f3c83" }}>Book tickets or explore animals</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;