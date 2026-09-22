const express = require("express");

const router = express.Router();

const {
    getAdminProfile,
    updateAdminProfile,
    getUsers,
    updateUser,
    updateUserStatus,
    inviteUser,
    getDashboardStats,
    getRecentApplications,
    getUserStats,
     getReportsStats,
     getWeeklyVerificationStats,
} = require("../controllers/adminController");

router.get("/dashboard/stats", getDashboardStats);

router.get("/dashboard/recent-applications", getRecentApplications);

// GET Admin Profile
router.get("/profile/:user_id", getAdminProfile);


// UPDATE Admin Profile
router.put("/profile/:user_id", updateAdminProfile);
router.get("/users/stats", getUserStats);
router.get("/reports/stats", getReportsStats);

router.get("/users", getUsers);
router.get(
    "/analytics/weekly-verifications",
    getWeeklyVerificationStats
);

router.put("/users/:user_id", updateUser);

router.put("/users/:user_id/status", updateUserStatus);

router.post("/users/invite", inviteUser);

module.exports = router;