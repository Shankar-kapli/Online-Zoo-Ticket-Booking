const db = require("./db");

db.query("SELECT * FROM animals", (err, result) => {
  if (err) console.log("Error:", err);
  else console.log("Animals:", result);
  db.end();
});