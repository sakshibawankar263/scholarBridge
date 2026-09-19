const express = require("express");
const router = express.Router();

const {
  getStudentProfile,
  getStudentDashboard,
  getStudentApplications,
  getStudentScholarships,
  submitStudentApplication
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");

const upload =
    require("../middleware/documentUploadMiddleware");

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

router.post(
    "/applications",
    authMiddleware,
    upload.fields([
        {
            name: "marksheet",
            maxCount: 1
        },
        {
            name: "income_certificate",
            maxCount: 1
        },
        {
            name: "aadhaar_card",
            maxCount: 1
        }
    ]),
    submitStudentApplication
);

module.exports = router;