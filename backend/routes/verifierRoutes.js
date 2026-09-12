const express = require("express");

const router = express.Router();

const {
    getVerifierProfile,
    updateVerifierProfile,

    getVerifierApplications,
    getVerifierApplicationById,

    getVerifierAssignments,
    updateVerificationAssignment,

    getApplicationDocuments,

    verifyDocument,
    rejectDocument,

    approveApplication,
    rejectApplication,

    getApplicationHistory
} = require("../controllers/verifierController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// ======================================================
// VERIFIER AUTHENTICATION & AUTHORIZATION
// ======================================================

router.use(authMiddleware);
router.use(roleMiddleware("verifier"));


// ======================================================
// VERIFIER PROFILE
// ======================================================

// GET verifier profile
router.get(
    "/profile",
    getVerifierProfile
);

// UPDATE verifier profile
router.put(
    "/profile",
    updateVerifierProfile
);


// ======================================================
// VERIFIER APPLICATIONS
// ======================================================

// GET all assigned applications
router.get(
    "/applications",
    getVerifierApplications
);

// GET single assigned application
router.get(
    "/applications/:id",
    getVerifierApplicationById
);


// ======================================================
// VERIFICATION ASSIGNMENTS
// ======================================================

// GET verifier assignments
router.get(
    "/assignments",
    getVerifierAssignments
);

// UPDATE assignment status
router.put(
    "/assignments/:id",
    updateVerificationAssignment
);


// ======================================================
// APPLICATION DOCUMENTS
// ======================================================

// GET documents of an application
router.get(
    "/applications/:id/documents",
    getApplicationDocuments
);


// ======================================================
// DOCUMENT VERIFICATION
// ======================================================

// VERIFY document
router.put(
    "/documents/:id/verify",
    verifyDocument
);

// REJECT document
router.put(
    "/documents/:id/reject",
    rejectDocument
);


// ======================================================
// APPLICATION APPROVAL / REJECTION
// ======================================================

// APPROVE application
router.put(
    "/applications/:id/approve",
    approveApplication
);

// REJECT application
router.put(
    "/applications/:id/reject",
    rejectApplication
);


// ======================================================
// APPLICATION HISTORY
// ======================================================

// GET application status history
router.get(
    "/applications/:id/history",
    getApplicationHistory
);


// ======================================================
// EXPORT ROUTER
// ======================================================

module.exports = router;