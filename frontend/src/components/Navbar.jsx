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
      background: "rgba(30, 144, 255, 0.95)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      padding: "12px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 4px 30px rgba(30, 144, 255, 0.4), 0 2px 10px rgba(0,0,0,0.2)",
      fontFamily: "'Poppins', sans-serif",
      position: "sticky",
      top: "0",
      zIndex: "1000",
      borderBottom: "2px solid rgba(255, 255, 255, 0.2)"
    }}>
      <Link 
        to="/home" 
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          color: "white",
          textDecoration: "none",
          transition: "all 0.3s ease"
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.03)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        {/* Professional Lion SVG Logo */}
        <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          {/* Glow effect */}
          <circle cx="20" cy="20" r="19" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5"/>
        </svg>
        <span style={{
          fontSize: "24px",
          fontWeight: "900",
          letterSpacing: "1.5px",
          background: "linear-gradient(135deg, #ffffff 0%, #ffd700 50%, #ffffff 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          textShadow: "none",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
        }}>
          ZOO EXPLORER
        </span>
      </Link>

      <div style={{
        display: "flex",
        gap: "8px",
        alignItems: "center"
      }}>
        <Link 
          to="/home" 
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: "700",
            padding: "8px 16px",
            borderRadius: "20px",
            transition: "all 0.3s ease",
            letterSpacing: "0.3px",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)"
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 4px 12px rgba(255,255,255,0.2)";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "rgba(255,255,255,0.1)";
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
          }}
        >
          🏠 Home
        </Link>

        <Link 
          to="/admin" 
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: "700",
            padding: "8px 16px",
            borderRadius: "20px",
            transition: "all 0.3s ease",
            letterSpacing: "0.3px",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)"
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 4px 12px rgba(255,255,255,0.2)";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "rgba(255,255,255,0.1)";
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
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
                fontSize: "14px",
                fontWeight: "700",
                padding: "8px 16px",
                borderRadius: "20px",
                transition: "all 0.3s ease",
                letterSpacing: "0.3px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 12px rgba(255,255,255,0.2)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.1)";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              📊 Dashboard
            </Link>

            <Link 
              to="/my-bookings" 
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: "700",
                padding: "8px 16px",
                borderRadius: "20px",
                transition: "all 0.3s ease",
                letterSpacing: "0.3px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 12px rgba(255,255,255,0.2)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.1)";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              📌 My Bookings
            </Link>

            <button
              onClick={logout}
              style={{
                color: "white",
                background: "rgba(255, 100, 100, 0.3)",
                border: "1px solid rgba(255, 150, 150, 0.4)",
                fontSize: "14px",
                fontWeight: "700",
                padding: "8px 16px",
                borderRadius: "20px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                letterSpacing: "0.3px"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 100, 100, 0.5)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255, 100, 100, 0.3)";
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
                fontSize: "14px",
                fontWeight: "700",
                padding: "8px 16px",
                borderRadius: "20px",
                transition: "all 0.3s ease",
                letterSpacing: "0.3px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 12px rgba(255,255,255,0.2)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.1)";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              🆕 Register
            </Link>

            <Link 
              to="/login" 
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: "700",
                padding: "8px 16px",
                borderRadius: "20px",
                transition: "all 0.3s ease",
                background: "rgba(255, 215, 0, 0.25)",
                border: "1px solid rgba(255, 215, 0, 0.4)",
                letterSpacing: "0.3px"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255, 215, 0, 0.4)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 15px rgba(255, 215, 0, 0.3)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255, 215, 0, 0.25)";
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