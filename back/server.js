require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Connect database
connectDB();

// Product API
app.use("/api/products", require("./routes/productRoutes"));

app.get("/", (req, res) => {
  res.send("MERN E-commerce API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});