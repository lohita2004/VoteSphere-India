
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const adminRoutes = require("./routes/adminRoutes");
const candidateRoutes = require("./routes/candidateRoutes");
const partyRoutes = require("./routes/partyRoutes");
const stateRoutes = require("./routes/stateRoutes");
const electionRoutes = require("./routes/electionRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const constituencyRoutes = require("./routes/constituencyRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to VoteSphere India Backend API"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "VoteSphere India API is working"
  });
});

// API routes
app.use("/api/admin", adminRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/parties", partyRoutes);
app.use("/api/states", stateRoutes);
app.use("/api/elections", electionRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/constituencies", constituencyRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found"
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// Connect database and start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`VoteSphere India Server running on port ${PORT}`);
  });
};

startServer();
