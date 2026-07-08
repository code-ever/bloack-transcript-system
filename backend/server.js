const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const db = require("./config/db");
console.log("JWT_SECRET:", process.env.JWT_SECRET);
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const transcriptRoutes = require("./routes/transcriptRoutes");

dotenv.config();
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads", "transcripts"))
);
// Test database connection
db.getConnection()
    .then(() => console.log("✅ MySQL Connected"))
    .catch((err) => console.log(err));

// Default Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Blockchain Transcript API Running..."
    });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/transcripts", transcriptRoutes);
console.log("Transcript routes loaded.");
// app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});