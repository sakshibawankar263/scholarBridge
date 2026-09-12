const express = require("express");

const router = express.Router();

const {
    getStudentProfile
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");

// Get logged-in student's profile
router.get(
    "/profile",
    authMiddleware,
    getStudentProfile
);

module.exports = router;