const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const path = require("path");

const connectDB = require("./config/db");
const habitRoutes = require("./routes/habitRoutes");
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");

dotenv.config({ path: path.resolve(__dirname, ".env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();

// Allowed CORS origins
const isProd = process.env.NODE_ENV === "production";
const toHttpsOrigin = (val) =>
  val ? `https://${val.replace(/^https?:\/\//, "").replace(/\/+$/, "")}` : null;

const allowedOrigins = [
  process.env.CLIENT_URL,
  process.env.FRONTEND_URL,
  toHttpsOrigin(process.env.VERCEL_URL),
  toHttpsOrigin(process.env.VERCEL_BRANCH_URL),
  toHttpsOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL),
  ...(!isProd
    ? ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"]
    : [])
].filter(Boolean);

app.use(
  cors((req, callback) => {
    const origin = req.header("Origin");
    const host = req.header("x-forwarded-host") || req.header("host");
    const proto = req.header("x-forwarded-proto") || req.protocol || "https";
    const sameOrigin = host ? `${proto}://${host}` : null;

    const isAllowed =
      !origin ||
      !isProd ||
      (sameOrigin && origin === sameOrigin) ||
      allowedOrigins.includes(origin);

    callback(null, {
      origin: isAllowed,
      credentials: true
    });
  })
);

app.use(express.json());

// Database readiness middleware for DB-dependent routes
const ensureDbConnected = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await connectDB();
    }
    next();
  } catch (error) {
    console.error("Database connection middleware error:", error.message || error);
    return res.status(503).json({
      message: "Database connection unavailable. Please try again shortly."
    });
  }
};

// Health check endpoint
const handleHealthCheck = async (req, res) => {
  let dbError = null;
  try {
    if (mongoose.connection.readyState !== 1) {
      await connectDB();
    }
  } catch (err) {
    const rawMsg = err?.message || "Database connection failed";
    dbError = rawMsg.replace(/mongodb(\+srv)?:\/\/[^\s]+/gi, "[REDACTED_URI]");
  }

  const isConnected = mongoose.connection.readyState === 1;
  res.status(isConnected ? 200 : 503).json({
    status: isConnected ? "ok" : "degraded",
    backend: "running",
    database: isConnected ? "connected" : "disconnected",
    jwtConfigured: Boolean(process.env.JWT_SECRET),
    dbConfigured: Boolean(process.env.MONGODB_URI || process.env.MONGO_URI),
    ...(dbError ? { dbError } : {})
  });
};

app.get("/api/health", handleHealthCheck);
app.get("/health", handleHealthCheck);
app.get("/api/health/db", handleHealthCheck);
app.get("/health/db", handleHealthCheck);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Habit Tracker API is running"
  });
});

// API routes - support both /api/... and direct mounts for flexible routing
app.use("/api/habits", ensureDbConnected, habitRoutes);
app.use("/habits", ensureDbConnected, habitRoutes);

app.use("/api/auth", ensureDbConnected, authRoutes);
app.use("/auth", ensureDbConnected, authRoutes);

app.use("/api/contact", ensureDbConnected, contactRoutes);
app.use("/contact", ensureDbConnected, contactRoutes);

// Server startup for local execution
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  connectDB().catch((err) => {
    console.error("DB connection error on startup:", err.message);
  });
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;