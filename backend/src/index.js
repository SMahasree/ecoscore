/**
 * 🌍 EcoLens Backend Server
 * Main Application Entry
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecolens";

// =============================
// Middleware
// =============================

// CORS (Allow frontend on port 3000)
app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, res, next) => {
  console.log(`📌 ${req.method} ${req.originalUrl}`);
  next();
});

// =============================
// Database Connection
// =============================
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:", err.message);
  });

// Handle Mongo Errors After Connection
mongoose.connection.on("error", (err) => {
  console.error("⚠️ MongoDB Runtime Error:", err.message);
});

// =============================
// Routes Import
// =============================
const productRoutes = require("./routes/productRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const trackingRoutes = require("./routes/trackingRoutes");

// =============================
// Health Check
// =============================
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
    timestamp: new Date().toISOString()
  });
});

// =============================
// API Routes
// =============================
app.use("/api/products", productRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/tracking", trackingRoutes);

// =============================
// Methodology Endpoint
// =============================
app.get("/api/methodology", (req, res) => {
  res.json({
    disclaimer:
      "Impact values are estimated using LCA datasets and category averages.",
    ecoScore: "0-100 (Higher = More Sustainable)",
    weights: {
      material: 40,
      manufacturing: 25,
      logistics: 20,
      packaging: 10,
      endOfLife: 5
    }
  });
});

// =============================
// Root
// =============================
app.get("/", (req, res) => {
  res.json({
    name: "EcoLens",
    version: "2.0.0",
    status: "running"
  });
});

// =============================
// 404 Handler
// =============================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.originalUrl
  });
});

// =============================
// Global Error Handler
// =============================
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    stack:
      process.env.NODE_ENV === "development"
        ? err.stack
        : undefined
  });
});

// =============================
// Start Server
// =============================
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════╗
║        🌍 EcoLens v2 Running     ║
╚══════════════════════════════════╝

🚀 Server: http://localhost:${PORT}
📡 API:    http://localhost:${PORT}/api
💚 Health: http://localhost:${PORT}/api/health
`);
});

module.exports = app;