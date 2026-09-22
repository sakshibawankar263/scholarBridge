const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const verifierRoutes = require("./routes/verifierRoutes");
const adminRoutes = require("./routes/adminRoutes");
const adminScholarshipRoutes = require("./routes/adminScholarshipRoutes");

const app = express();

/*
 * ==============================
 * Global Middleware
 * ==============================
 */

// Allow requests from frontend/client applications
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);

/*
 * ==============================
 * Health Check
 * ==============================
 *
 * Used to confirm that the ScholarBridge
 * backend server is running.
 */
app.get("/api/health", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "ScholarBridge API is running"
    });
});


/*
 * ==============================
 * Authentication Routes
 * ==============================
 *
 * Base URL:
 * /api/auth
 *
 * Routes:
 * POST /api/auth/register
 * POST /api/auth/login
 * GET  /api/auth/me
 * POST /api/auth/logout
 */
app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/verifier", verifierRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminScholarshipRoutes);



/*
 * ==============================
 * Root Route
 * ==============================
 */
app.get("/", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Welcome to ScholarBridge API"
    });
});




/*
 * ==============================
 * 404 Handler
 * ==============================
 *
 * Handles requests for API routes
 * that do not exist.
 */
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


/*
 * ==============================
 * Global Error Handler
 * ==============================
 *
 * Handles unexpected errors that
 * reach Express.
 */
app.use((err, req, res, next) => {
    console.error("Server error:", err);

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});


module.exports = app;