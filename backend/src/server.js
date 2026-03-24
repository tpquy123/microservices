require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const warrantyRoutes = require("./routes/warrantyRoutes");
const productRoutes = require("./routes/productRoutes");
const { errorHandler, notFound } = require("./middleware/errorHandler");

// Connect to MongoDB
connectDB();

const app = express();

// ─────────────────────────────────────────────
// CORS Configuration (microservices-ready)
// ─────────────────────────────────────────────
const corsOrigins = process.env.CORS_ORIGINS;
const corsOptions = {
  origin:
    corsOrigins === "*" ? "*" : corsOrigins.split(",").map((o) => o.trim()),
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  credentials: corsOrigins !== "*",
};
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// ─────────────────────────────────────────────
// Health Check
// ─────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🍎 Apple Warranty Management API is running",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, status: "OK", uptime: process.uptime() });
});

// ─────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────
app.use("/api/warranty", warrantyRoutes);
app.use("/api/products", productRoutes);

// ─────────────────────────────────────────────
// 404 & Error Handlers
// ─────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API base: http://localhost:${PORT}/api`);
  console.log(`🌍 CORS: ${corsOrigins}`);
  console.log(`🗄️  Mode: ${process.env.NODE_ENV}\n`);
});

module.exports = app;
