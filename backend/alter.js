const db = require("./db");

db.query("ALTER TABLE animals ADD COLUMN description TEXT", (err) => {
  if (err) console.log("Error adding description:", err.message);
  else console.log("Added description column");
});

db.query("ALTER TABLE animals ADD COLUMN price DECIMAL(10,2)", (err) => {
  if (err) console.log("Error adding price:", err.message);
  else console.log("Added price column");
});

db.query("ALTER TABLE bookings ADD COLUMN category VARCHAR(255)", (err) => {
  if (err) console.log("Error adding category to bookings:", err.message);
  else console.log("Added category column to bookings");
});

db.query("ALTER TABLE bookings ADD COLUMN price DECIMAL(10,2)", (err) => {
  if (err) console.log("Error adding price to bookings:", err.message);
  else console.log("Added price column to bookings");
});

db.end();