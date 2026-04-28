const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM bookings", (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).send("Unable to fetch bookings");
    } else {
      res.send(result);
    }
  });
});

router.post("/", (req, res) => {
  const { name, people, date, animals, category, price } = req.body;

  const animalsStr = Array.isArray(animals) ? animals.join(",") : String(animals || "");

  db.query(
    "INSERT INTO bookings (name, people, visit_date, animals, category, price) VALUES (?, ?, ?, ?, ?, ?)",
    [name, people, date, animalsStr, category, price],  // ← date (variable) → visit_date (column)
    (err) => {
      if (err) {
        console.error(err);
        res.status(500).send("Booking failed");
      } else {
        res.send("Booked");
      }
    }
  );
});

module.exports = router;