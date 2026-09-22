const express = require("express");
const router = express.Router();

const {
    getVerifierProfile,
    updateVerifierProfile,
    getApplications,
    getApplicationById,
    getAssignments,
    updateAssignment,
    getApplicationDocuments,
    verifyDocument,
    rejectDocument,
    approveApplication,
    rejectApplication,
    getApplicationHistory
} = require("../controllers/verifierController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.use(authMiddleware);
router.use(roleMiddleware("verifier"));

router.get("/profile", getVerifierProfile);
router.put("/profile", updateVerifierProfile);

router.get("/applications", getApplications);
router.get("/applications/:id", getApplicationById);

router.get("/assignments", getAssignments);
router.put("/assignments/:id", updateAssignment);

router.get("/applications/:id/documents", getApplicationDocuments);

router.put("/documents/:id/verify", verifyDocument);
router.put("/documents/:id/reject", rejectDocument);

router.put("/applications/:id/approve", approveApplication);
router.put("/applications/:id/reject", rejectApplication);

router.get("/applications/:id/history", getApplicationHistory);

module.exports = router;