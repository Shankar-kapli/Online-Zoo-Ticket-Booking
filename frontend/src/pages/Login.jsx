import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [data, setData] = useState({});
  const nav = useNavigate();

  const login = () => {
    if (!data.username || !data.password) {
      alert("Please enter both username and password.");
      return;
    }
    // Trim whitespace from inputs
    const loginData = {
      username: data.username.trim(),
      password: data.password.trim()
    };
    axios.post("http://localhost:3001/auth/login", loginData)
      .then(res => {
        if (res.data.success) {
          const user = res.data.user;
          localStorage.setItem("zooUser", JSON.stringify(user));
          if (user.role === "admin") nav("/admin");
          else nav("/home");
        } else {
          alert(res.data.message || "Invalid username or password.");
        }
      })
      .catch(() => {
        alert("Unable to login at this time. Make sure the backend server is running.");
      });
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      width: "100%",
      height: "100vh",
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
        padding: "50px 40px",
        width: "100%",
        maxWidth: "450px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        animation: "slideUp 0.5s ease"
      }}>
        <h1 style={{
          textAlign: "center",
          fontSize: "42px",
          fontWeight: "bold",
          color: "#1e90ff",
          marginBottom: "10px",
          letterSpacing: "1px"
        }}>
          🔐 User Login
        </h1>

        <p style={{
          textAlign: "center",
          fontSize: "14px",
          color: "#999",
          marginBottom: "18px"
        }}>
          Sign in to access your dashboard or admin panel.
        </p>

        <p style={{
          textAlign: "center",
          fontSize: "13px",
          color: "#666",
          marginBottom: "30px"
        }}>
          New here? Create an account on the register page.
        </p>

        <input 
          placeholder="Username" 
          onChange={e => setData({...data, username: e.target.value})}
          style={{
            width: "100%",
            padding: "16px 20px",
            marginBottom: "18px",
            borderRadius: "12px",
            border: "2px solid #667eea",
            fontSize: "16px",
            fontWeight: "500",
            transition: "all 0.3s",
            boxSizing: "border-box"
          }}
          onFocus={(e) => e.target.style.borderColor = "#764ba2"}
          onBlur={(e) => e.target.style.borderColor = "#667eea"}
        />

        <input 
          placeholder="Password" 
          type="password"
          onChange={e => setData({...data, password: e.target.value})}
          style={{
            width: "100%",
            padding: "16px 20px",
            marginBottom: "30px",
            borderRadius: "12px",
            border: "2px solid #667eea",
            fontSize: "16px",
            fontWeight: "500",
            transition: "all 0.3s",
            boxSizing: "border-box"
          }}
          onFocus={(e) => e.target.style.borderColor = "#764ba2"}
          onBlur={(e) => e.target.style.borderColor = "#667eea"}
        />

        <button 
          onClick={login}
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
          Login
        </button>

        <p style={{
          textAlign: "center",
          fontSize: "14px",
          color: "#555",
          marginTop: "18px"
        }}>
          New user? <span style={{ color: "#1e90ff", cursor: "pointer" }} onClick={() => window.location.href = "/register"}>Create an account</span>
        </p>
      </div>
    </div>
  );
}

export default Login;