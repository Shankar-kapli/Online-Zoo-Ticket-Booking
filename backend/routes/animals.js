const express = require("express");
const router = express.Router();
const db = require("../db");
const multer = require("multer");
const path = require("path");

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// GET
router.get("/", (req, res) => {
  db.query("SELECT * FROM animals", (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});

// POST
router.post("/", upload.single("image"), (req, res) => {
  const { name, type, age, category, description, price } = req.body;
  const image = req.file ? req.file.filename : null;
  db.query(
    "INSERT INTO animals (name, type, age, category, image, description, price) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [name, type, age, category, image, description, price],
    (err) => {
      if (err) {
        console.error("Error inserting animal:", err);
        return res.status(500).send("Error adding animal");
      }
      res.send("Added");
    }
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM animals WHERE id = ?", [req.params.id], () =>
    res.send("Deleted")
  );
});

module.exports = router;