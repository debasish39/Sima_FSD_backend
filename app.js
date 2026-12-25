
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

// Trust Render's reverse proxy
app.set("trust proxy", 1);

// Security headers
app.use(helmet());

// CORS configuration
const allowedOrigins = [
  "https://adminsimanchala.netlify.app","http://localhost:5173","http://localhost:5174",
  "https://simanchalapadhi.netlify.app",
];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Request body size limit
app.use(express.json({ limit: "1mb" }));

// API Routes
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));
app.use("/api/gallery", require("./routes/galleryRoutes"));
app.use("/api/serials", require("./routes/serialRoutes"));
app.use("/api/biodata", require("./routes/biodataRoutes"));
app.use("/api/experience", require("./routes/experienceRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Simanchala Portfolio API is running!",
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Central error handler
app.use((err, req, res, next) => {
  console.error("API Error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message:
      err.status && err.status < 500
        ? err.message
        : "Internal server error",
  });
});

module.exports = app;
