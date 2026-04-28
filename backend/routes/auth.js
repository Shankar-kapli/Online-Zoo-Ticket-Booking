const express = require("express");
const router = express.Router();
const db = require("../db");

// Login endpoint
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.send({ success: false, message: "Please provide username and password." });
  }

  db.query(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    [username, password],
    (err, result) => {
      if (err) {
        console.error("Login error:", err);
        return res.send({ success: false, message: "Server error. Please try again." });
      }

      if (result.length > 0) {
        const user = result[0];
        // Don't send password back to client
        const { password: pw, ...safeUser } = user;
        res.send({ success: true, user: safeUser });
      } else {
        res.send({ success: false, message: "Invalid username or password." });
      }
    }
  );
});

// Register endpoint
router.post("/register", (req, res) => {
  const { username, password, name } = req.body;

  if (!username || !password || !name) {
    return res.send({ success: false, message: "Please provide all required fields." });
  }

  // Check if username already exists
  db.query(
    "SELECT id FROM users WHERE username = ?",
    [username],
    (err, result) => {
      if (err) {
        console.error("Register check error:", err);
        return res.send({ success: false, message: "Server error. Please try again." });
      }

      if (result.length > 0) {
        return res.send({ success: false, message: "Username already exists." });
      }

      // Insert new user
      db.query(
        "INSERT INTO users (username, password, name, role) VALUES (?, ?, ?, 'user')",
        [username, password, name],
        (err, result) => {
          if (err) {
            console.error("Register error:", err);
            return res.send({ success: false, message: "Server error. Please try again." });
          }

          // Return the newly created user
          const newUser = {
            id: result.insertId,
            username,
            name,
            role: "user"
          };
          res.send({ success: true, user: newUser, message: "Registration successful!" });
        }
      );
    }
  );
});

module.exports = router;