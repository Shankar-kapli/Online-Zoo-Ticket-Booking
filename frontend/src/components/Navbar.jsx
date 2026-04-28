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
          color: "white",
          textDecoration: "none",
          fontSize: "26px",
          fontWeight: "bold",
          letterSpacing: "1px",
          transition: "all 0.3s ease"
        }}
        onMouseOver={(e) => {
          e.target.style.transform = "scale(1.1)";
          e.target.style.textShadow = "0 4px 10px rgba(0,0,0,0.2)";
        }}
        onMouseOut={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.textShadow = "none";
        }}
      >
        🐅 ZOO EXPLORER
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