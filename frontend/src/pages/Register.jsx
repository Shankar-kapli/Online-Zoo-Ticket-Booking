import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [data, setData] = useState({ username: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const register = () => {
    if (!data.username || !data.password || !data.name) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);
    // Trim whitespace from inputs
    const registerData = {
      username: data.username.trim(),
      password: data.password.trim(),
      name: data.name.trim()
    };
    axios.post("http://localhost:3001/auth/register", registerData)
      .then(res => {
        setLoading(false);
        if (res.data.success) {
          localStorage.setItem("zooUser", JSON.stringify(res.data.user));
          nav("/login");
        } else {
          alert(res.data.message || "Registration failed.");
        }
      })
      .catch(() => {
        setLoading(false);
        alert("Unable to register at this time.");
      });
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      width: "100%",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Poppins', sans-serif",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      <div style={{
        background: "white",
        borderRadius: "20px",
        padding: "40px 30px",
        width: "100%",
        maxWidth: "450px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
        animation: "slideUp 0.5s ease"
      }}>
        <h1 style={{
          textAlign: "center",
          fontSize: "38px",
          fontWeight: "bold",
          color: "#1e90ff",
          marginBottom: "8px",
          letterSpacing: "1px"
        }}>
          📝 Create Account
        </h1>

        <p style={{
          textAlign: "center",
          fontSize: "14px",
          color: "#777",
          marginBottom: "24px"
        }}>
          Register as a zoo visitor and access your dashboard.
        </p>

        <input
          placeholder="Full Name"
          value={data.name}
          onChange={e => setData({ ...data, name: e.target.value })}
          style={{
            width: "100%",
            padding: "14px 18px",
            marginBottom: "14px",
            borderRadius: "12px",
            border: "2px solid #667eea",
            fontSize: "15px",
            fontWeight: "500",
            transition: "all 0.3s",
            boxSizing: "border-box"
          }}
          onFocus={e => e.target.style.borderColor = "#764ba2"}
          onBlur={e => e.target.style.borderColor = "#667eea"}
        />

        <input
          placeholder="Username"
          value={data.username}
          onChange={e => setData({ ...data, username: e.target.value })}
          style={{
            width: "100%",
            padding: "14px 18px",
            marginBottom: "14px",
            borderRadius: "12px",
            border: "2px solid #667eea",
            fontSize: "15px",
            fontWeight: "500",
            transition: "all 0.3s",
            boxSizing: "border-box"
          }}
          onFocus={e => e.target.style.borderColor = "#764ba2"}
          onBlur={e => e.target.style.borderColor = "#667eea"}
        />

        <input
          placeholder="Password"
          type="password"
          value={data.password}
          onChange={e => setData({ ...data, password: e.target.value })}
          style={{
            width: "100%",
            padding: "14px 18px",
            marginBottom: "24px",
            borderRadius: "12px",
            border: "2px solid #667eea",
            fontSize: "15px",
            fontWeight: "500",
            transition: "all 0.3s",
            boxSizing: "border-box"
          }}
          onFocus={e => e.target.style.borderColor = "#764ba2"}
          onBlur={e => e.target.style.borderColor = "#667eea"}
        />

        <button
          onClick={register}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px 30px",
            background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "700",
            boxShadow: "0 8px 20px rgba(30, 144, 255, 0.4)",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "1px"
          }}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </div>
    </div>
  );
}

export default Register;