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


module.exports = router;