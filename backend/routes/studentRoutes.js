const express = require("express");
const router = express.Router();

const {
  getStudentProfile,
  getStudentDashboard,
  getStudentApplications,
  getStudentScholarships
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");



router.get(
  "/profile",
  authMiddleware,
  getStudentProfile
);

router.get(
  "/dashboard",
  authMiddleware,
  getStudentDashboard
);

router.get(
  "/applications",
  authMiddleware,
  getStudentApplications
);

router.get(
  "/scholarships",
  authMiddleware,
  getStudentScholarships
);

module.exports = router;