import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("zooUser") || "null");

  const logout = () => {
    localStorage.removeItem("zooUser");
    navigate("/login");
  };

  return (
    <nav style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      padding: "18px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 8px 20px rgba(30, 144, 255, 0.3)",
      fontFamily: "'Poppins', sans-serif",
      position: "sticky",
      top: "0",
      zIndex: "1000"
    }}>
      <Link 
        to="/home" 
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "white",
          textDecoration: "none",
          fontSize: "28px",
          fontWeight: "800",
          letterSpacing: "2px",
          transition: "all 0.3s ease",
          textShadow: "0 2px 4px rgba(0,0,0,0.2)"
        }}
        onMouseOver={(e) => {
          e.target.style.transform = "scale(1.05)";
          e.target.style.textShadow = "0 4px 15px rgba(0,0,0,0.3)";
        }}
        onMouseOut={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.textShadow = "0 2px 4px rgba(0,0,0,0.2)";
        }}
      >
        {/* Professional Lion SVG Logo */}
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lionMane" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b"/>
              <stop offset="50%" stopColor="#d97706"/>
              <stop offset="100%" stopColor="#b45309"/>
            </linearGradient>
            <linearGradient id="lionFace" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef3c7"/>
              <stop offset="100%" stopColor="#fde68a"/>
            </linearGradient>
            <filter id="lionShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="rgba(0,0,0,0.3)"/>
            </filter>
          </defs>
          {/* Mane - outer circle */}
          <circle cx="20" cy="20" r="18" fill="url(#lionMane)" filter="url(#lionShadow)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5"/>
          {/* Face - inner circle */}
          <circle cx="20" cy="21" r="11" fill="url(#lionFace)"/>
          {/* Ears */}
          <circle cx="11" cy="13" r="4" fill="url(#lionMane)"/>
          <circle cx="29" cy="13" r="4" fill="url(#lionMane)"/>
          <circle cx="11" cy="13" r="2.5" fill="url(#lionFace)"/>
          <circle cx="29" cy="13" r="2.5" fill="url(#lionFace)"/>
          {/* Eyes */}
          <ellipse cx="16" cy="19" rx="2" ry="2.5" fill="#1f2937"/>
          <ellipse cx="24" cy="19" rx="2" ry="2.5" fill="#1f2937"/>
          <circle cx="16.5" cy="18.5" r="0.8" fill="white"/>
          <circle cx="24.5" cy="18.5" r="0.8" fill="white"/>
          {/* Nose */}
          <ellipse cx="20" cy="23" rx="2.5" ry="2" fill="#92400e"/>
          <ellipse cx="19" cy="22.5" rx="0.8" ry="0.6" fill="rgba(255,255,255,0.4)"/>
          <ellipse cx="21" cy="22.5" rx="0.8" ry="0.6" fill="rgba(255,255,255,0.4)"/>
          {/* Mouth */}
          <path d="M18 25 Q20 27 22 25" stroke="#92400e" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          {/* Whisker dots */}
          <circle cx="13" cy="23" r="0.6" fill="#92400e" opacity="0.6"/>
          <circle cx="27" cy="23" r="0.6" fill="#92400e" opacity="0.6"/>
        </svg>
        <span style={{
          background: "linear-gradient(90deg, #ffffff 0%, #f0f0f0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          ZOO EXPLORER
        </span>
      </Link>

      <div style={{
        display: "flex",
        gap: "30px",
        alignItems: "center"
      }}>
        <Link 
          to="/home" 
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "16px",
            fontWeight: "600",
            padding: "10px 20px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            letterSpacing: "0.5px"
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.transform = "translateY(0)";
          }}
        >
          🏠 Home
        </Link>

        <Link 
          to="/admin" 
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "16px",
            fontWeight: "600",
            padding: "10px 20px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            letterSpacing: "0.5px"
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.transform = "translateY(0)";
          }}
        >
          ⚙️ Admin
        </Link>

        {currentUser ? (
          <>
            <Link 
              to="/dashboard" 
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                transition: "all 0.3s ease",
                letterSpacing: "0.5px"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              📊 Dashboard
            </Link>

            <Link 
              to="/my-bookings" 
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                transition: "all 0.3s ease",
                letterSpacing: "0.5px"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              📌 My Bookings
            </Link>

            <button
              onClick={logout}
              style={{
                color: "white",
                background: "rgba(255, 255, 255, 0.15)",
                border: "2px solid rgba(255, 255, 255, 0.3)",
                fontSize: "16px",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                letterSpacing: "0.5px"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              🚪 Logout
            </button>
          </>
        ) : (
          <>
            <Link 
              to="/register"
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                transition: "all 0.3s ease",
                letterSpacing: "0.5px"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              🆕 Register
            </Link>

            <Link 
              to="/login" 
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "600",
                padding: "10px 20px",
                borderRadius: "8px",
                transition: "all 0.3s ease",
                background: "rgba(255, 255, 255, 0.15)",
                border: "2px solid rgba(255, 255, 255, 0.3)",
                letterSpacing: "0.5px"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              🔐 Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;