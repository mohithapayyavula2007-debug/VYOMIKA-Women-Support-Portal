

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Authentication Routes
app.use("/api/auth", authRoutes);

// Resources Routes
app.use("/api/resources", resourceRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Women Support Portal Backend is Running!");
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
