const express = require("express");

const router = express.Router();

const {
    getCategories,
    addCategory,
    updateCategory,
    deleteCategory,

    getScholarships,
    addScholarship,
    updateScholarship,
    deleteScholarship,

    getEligibilityCriteria,
    addEligibilityCriteria,
    updateEligibilityCriteria,
    deleteEligibilityCriteria,

    getMonthlyApplicationStats,
    getCategoryApplicationStats,
    getScholarshipStats,
    getFundsDisbursed,
    getAverageProcessTime,

    getMonthlyApplicationStatus,
    getMonthlyDisbursements,
    getWeeklyVerificationStatus,
    getMonthlyApprovalStats
} = require("../controllers/scholarshipAdminController");


// ===============================
// CATEGORY ROUTES
// ===============================

router.get("/categories", getCategories);

router.post("/categories", addCategory);

router.put("/categories/:category_id", updateCategory);

router.delete("/categories/:category_id", deleteCategory);


// ===============================
// SCHOLARSHIP ROUTES
// ===============================

router.get("/scholarships", getScholarships);
router.get("/scholarships/stats", getScholarshipStats);

router.get(
    "/analytics/monthly-application-status",
    getMonthlyApplicationStatus
);

router.get(
    "/analytics/monthly-disbursements",
    getMonthlyDisbursements
);

router.get(
    "/analytics/weekly-verification-status",
    getWeeklyVerificationStatus
);

router.get(
    "/analytics/monthly-approval",
    getMonthlyApprovalStats
);

router.post("/scholarships", addScholarship);
router.put("/scholarships/:scholarship_id", updateScholarship);
router.delete("/scholarships/:scholarship_id", deleteScholarship);

// ===============================
// ELIGIBILITY CRITERIA ROUTES
// ===============================

router.get(
    "/scholarships/:scholarship_id/eligibility",
    getEligibilityCriteria
);

router.post(
    "/scholarships/:scholarship_id/eligibility",
    addEligibilityCriteria
);

router.put(
    "/eligibility/:eligibility_id",
    updateEligibilityCriteria
);

router.delete(
    "/eligibility/:eligibility_id",
    deleteEligibilityCriteria
);

router.get(
    "/analytics/monthly-applications",
    getMonthlyApplicationStats
);

router.get(
    "/analytics/category-applications",
    getCategoryApplicationStats
);

router.get("/dashboard/funds-disbursed", getFundsDisbursed);

router.get(
    "/dashboard/average-process-time",
    getAverageProcessTime
);

module.exports = router;