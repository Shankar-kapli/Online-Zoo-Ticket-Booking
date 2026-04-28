import axios from "axios";
import { useState, useEffect } from "react";

function Admin() {
  const [animal, setAnimal] = useState({});
  const [image, setImage] = useState(null);
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    fetchAnimals();
  }, []);

  const fetchAnimals = () => {
    axios.get("http://localhost:3001/animals")
      .then(res => setAnimals(res.data));
  };

  const addAnimal = () => {
    const formData = new FormData();
    formData.append("name", animal.name || "");
    formData.append("type", animal.type || "");
    formData.append("age", animal.age || "");
    formData.append("category", animal.category || "");
    formData.append("description", animal.description || "");
    formData.append("price", animal.price || "");
    if (image) {
      formData.append("image", image);
    }

    axios.post("http://localhost:3001/animals", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })
      .then(() => {
        alert("Added");
        fetchAnimals();
        setAnimal({});
        setImage(null);
      });
  };

  const deleteAnimal = (id) => {
    axios.delete(`http://localhost:3001/animals/${id}`)
      .then(() => {
        alert("Deleted");
        fetchAnimals();
      });
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      width: "100%",
      height: "100vh",
      padding: "40px 20px",
      boxSizing: "border-box",
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      flexDirection: "column",
      overflow: "auto"
    }}>
      <h1 style={{
        textAlign: "center",
        fontSize: "48px",
        fontWeight: "bold",
        color: "white",
        marginBottom: "40px",
        textShadow: "0 4px 15px rgba(0,0,0,0.2)",
        letterSpacing: "2px"
      }}>
        🐻 Admin Panel
      </h1>

      {/* Add Animal Form */}
      <div style={{
        maxWidth: "600px",
        margin: "0 auto 50px",
        background: "white",
        borderRadius: "20px",
        padding: "40px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
        width: "100%",
        boxSizing: "border-box"
      }}>
        <h2 style={{
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "30px",
          color: "#1e90ff",
          borderBottom: "3px solid #1e90ff",
          paddingBottom: "15px"
        }}>
          ➕ Add New Animal
        </h2>
        
        <input 
          placeholder="Animal Name" 
          value={animal.name || ""} 
          onChange={e => setAnimal({...animal, name: e.target.value})}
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
          placeholder="Animal Type (e.g., Mammal)" 
          value={animal.type || ""} 
          onChange={e => setAnimal({...animal, type: e.target.value})}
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
          placeholder="Age (years)" 
          value={animal.age || ""} 
          onChange={e => setAnimal({...animal, age: e.target.value})}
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
        
        <select 
          value={animal.category || ""} 
          onChange={e => setAnimal({...animal, category: e.target.value})}
          style={{
            width: "100%",
            padding: "16px 20px",
            marginBottom: "18px",
            borderRadius: "12px",
            border: "2px solid #667eea",
            fontSize: "16px",
            fontWeight: "500",
            transition: "all 0.3s",
            boxSizing: "border-box",
            backgroundColor: "white"
          }}
          onFocus={(e) => e.target.style.borderColor = "#764ba2"}
          onBlur={(e) => e.target.style.borderColor = "#667eea"}
        >
          <option value="">Select Category</option>
          <option value="Wild Animals">Wild Animals</option>
          <option value="Domestic Animals">Domestic Animals</option>
          <option value="Birds">Birds</option>
          <option value="Aquatic Animals">Aquatic Animals</option>
          <option value="Reptiles">Reptiles</option>
          <option value="Amphibians">Amphibians</option>
        </select>

        <textarea 
          placeholder="Description" 
          value={animal.description || ""} 
          onChange={e => setAnimal({...animal, description: e.target.value})}
          style={{
            width: "100%",
            padding: "16px 20px",
            marginBottom: "18px",
            borderRadius: "12px",
            border: "2px solid #667eea",
            fontSize: "16px",
            fontWeight: "500",
            transition: "all 0.3s",
            boxSizing: "border-box",
            resize: "vertical",
            minHeight: "80px"
          }}
          onFocus={(e) => e.target.style.borderColor = "#764ba2"}
          onBlur={(e) => e.target.style.borderColor = "#667eea"}
        />

        <input 
          placeholder="Price (₹)" 
          type="number"
          value={animal.price || ""} 
          onChange={e => setAnimal({...animal, price: e.target.value})}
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
          type="file" 
          accept="image/*" 
          onChange={e => setImage(e.target.files[0])}
          style={{
            width: "100%",
            padding: "14px 20px",
            marginBottom: "25px",
            borderRadius: "12px",
            border: "2px dashed #667eea",
            fontSize: "16px",
            fontWeight: "500",
            boxSizing: "border-box",
            cursor: "pointer",
            transition: "all 0.3s"
          }}
        />

        <button 
          onClick={addAnimal}
          style={{
            width: "100%",
            padding: "18px 30px",
            background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "bold",
            boxShadow: "0 8px 20px rgba(30, 144, 255, 0.4)",
            transition: "all 0.3s ease",
            marginTop: "10px",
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
          ➕ Add Animal
        </button>
      </div>

      {/* Animals List */}
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        width: "100%",
        paddingLeft: "20px",
        paddingRight: "20px",
        boxSizing: "border-box"
      }}>
        <h2 style={{
          fontSize: "36px",
          fontWeight: "bold",
          marginBottom: "30px",
          color: "white",
          textShadow: "0 4px 15px rgba(0,0,0,0.3)",
          letterSpacing: "1px"
        }}>
          🦁 Animals Database
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "40px"
        }}>
          {animals.map(a => (
            <div key={a.id} style={{
              background: "white",
              borderRadius: "16px",
              padding: "25px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              transition: "all 0.3s ease",
              border: "2px solid transparent"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.25)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
            }}>
              <h3 style={{
                fontSize: "22px",
                fontWeight: "bold",
                color: "#1e90ff",
                marginBottom: "12px"
              }}>
                {a.name}
              </h3>
              <p style={{
                fontSize: "15px",
                color: "#666",
                marginBottom: "8px",
                fontWeight: "500"
              }}>
                <strong>Type:</strong> {a.type}
              </p>
              <p style={{
                fontSize: "15px",
                color: "#666",
                marginBottom: "8px",
                fontWeight: "500"
              }}>
                <strong>Age:</strong> {a.age} years
              </p>
              <p style={{
                fontSize: "15px",
                color: "#666",
                marginBottom: "20px",
                fontWeight: "500"
              }}>
                <strong>Category:</strong> {a.category}
              </p>
              <button 
                onClick={() => deleteAnimal(a.id)}
                style={{
                  width: "100%",
                  padding: "14px 20px",
                  background: "linear-gradient(135deg, #ff6b6b 0%, #ff8c42 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                  boxShadow: "0 6px 15px rgba(255, 107, 107, 0.3)",
                  transition: "all 0.3s ease",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px"
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = "0 10px 25px rgba(255, 107, 107, 0.5)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 6px 15px rgba(255, 107, 107, 0.3)";
                }}
              >
                🗑️ Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Admin;