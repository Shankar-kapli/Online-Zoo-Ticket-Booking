const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/animals", require("./routes/animals"));
app.use("/booking", require("./routes/booking"));
app.use("/auth", require("./routes/auth"));

app.listen(3001, () => console.log("Server running on 3001"));