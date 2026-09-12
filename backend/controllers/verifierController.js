const db = require("../config/database");


// ======================================================
// GET VERIFIER PROFILE
// GET /api/verifier/profile
// ======================================================
const getVerifierProfile = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const [rows] = await db.execute(
            `SELECT 
                v.verifier_id,
                v.user_id,
                v.verifier_name,
                v.department,
                v.designation,
                v.contact_number,
                v.status,
                u.email
             FROM verifiers v
             JOIN users u ON v.user_id = u.user_id
             WHERE v.user_id = ?`,
            [userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Verifier profile not found"
            });
        }

        res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (error) {
        console.error("Get verifier profile error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch verifier profile"
        });
    }
};


// ======================================================
// UPDATE VERIFIER PROFILE
// PUT /api/verifier/profile
// ======================================================
const updateVerifierProfile = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const {
            verifier_name,
            department,
            designation,
            contact_number
        } = req.body;

        const [result] = await db.execute(
            `UPDATE verifiers
             SET verifier_name = ?,
                 department = ?,
                 designation = ?,
                 contact_number = ?
             WHERE user_id = ?`,
            [
                verifier_name,
                department,
                designation,
                contact_number,
                userId
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Verifier profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Verifier profile updated successfully"
        });

    } catch (error) {
        console.error("Update verifier profile error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update verifier profile"
        });
    }
};


// ======================================================
// GET ASSIGNED APPLICATIONS
// GET /api/verifier/applications
// ======================================================
const getVerifierApplications = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const [verifierRows] = await db.execute(
            `SELECT verifier_id
             FROM verifiers
             WHERE user_id = ?`,
            [userId]
        );

        if (verifierRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Verifier not found"
            });
        }

        const verifierId = verifierRows[0].verifier_id;

        const [applications] = await db.execute(
            `SELECT
                va.assignment_id,
                va.application_id,
                va.assigned_at,
                va.assignment_status,
                a.student_id,
                a.scholarship_id,
                a.application_date,
                a.status
             FROM verification_assignments va
             JOIN applications a
                ON va.application_id = a.application_id
             WHERE va.verifier_id = ?
             ORDER BY va.assigned_at DESC`,
            [verifierId]
        );

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
        console.error("Get verifier applications error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch assigned applications"
        });
    }
};


// ======================================================
// GET SINGLE APPLICATION
// GET /api/verifier/applications/:id
// ======================================================
const getVerifierApplicationById = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;

        const [rows] = await db.execute(
            `SELECT
                va.assignment_id,
                va.assignment_status,
                va.assigned_at,
                a.application_id,
                a.student_id,
                a.scholarship_id,
                a.application_date,
                a.status
             FROM verification_assignments va
             JOIN applications a
                ON va.application_id = a.application_id
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             WHERE a.application_id = ?
             AND v.user_id = ?`,
            [applicationId, userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Application not found or not assigned to you"
            });
        }

        res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (error) {
        console.error("Get application error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch application"
        });
    }
};


// ======================================================
// GET VERIFIER ASSIGNMENTS
// GET /api/verifier/assignments
// ======================================================
const getVerifierAssignments = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const [rows] = await db.execute(
            `SELECT
                va.assignment_id,
                va.application_id,
                va.assigned_at,
                va.assignment_status
             FROM verification_assignments va
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             WHERE v.user_id = ?
             ORDER BY va.assigned_at DESC`,
            [userId]
        );

        res.status(200).json({
            success: true,
            data: rows
        });

    } catch (error) {
        console.error("Get assignments error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch assignments"
        });
    }
};


// ======================================================
// UPDATE ASSIGNMENT STATUS
// PUT /api/verifier/assignments/:id
// ======================================================
const updateVerificationAssignment = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const assignmentId = req.params.id;
        const { assignment_status } = req.body;

        const allowedStatuses = [
            "assigned",
            "in_progress",
            "completed"
        ];

        if (!allowedStatuses.includes(assignment_status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid assignment status"
            });
        }

        const [result] = await db.execute(
            `UPDATE verification_assignments va
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             SET va.assignment_status = ?
             WHERE va.assignment_id = ?
             AND v.user_id = ?`,
            [
                assignment_status,
                assignmentId,
                userId
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Assignment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Assignment status updated successfully"
        });

    } catch (error) {
        console.error("Update assignment error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update assignment"
        });
    }
};


// ======================================================
// GET APPLICATION DOCUMENTS
// GET /api/verifier/applications/:id/documents
// ======================================================
const getApplicationDocuments = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;

        const [assignment] = await db.execute(
            `SELECT va.assignment_id
             FROM verification_assignments va
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             WHERE va.application_id = ?
             AND v.user_id = ?`,
            [applicationId, userId]
        );

        if (assignment.length === 0) {
            return res.status(403).json({
                success: false,
                message: "You are not assigned to this application"
            });
        }

        const [documents] = await db.execute(
            `SELECT
                d.document_id,
                d.application_id,
                d.document_type,
                d.document_name,
                d.document_path,
                dv.document_verification_id,
                dv.verification_status,
                dv.remarks,
                dv.verified_at
             FROM documents d
             LEFT JOIN document_verifications dv
                ON d.document_id = dv.document_id
             WHERE d.application_id = ?
             ORDER BY d.document_id`,
            [applicationId]
        );

        res.status(200).json({
            success: true,
            data: documents
        });

    } catch (error) {
        console.error("Get documents error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch application documents"
        });
    }
};


// ======================================================
// VERIFY DOCUMENT
// PUT /api/verifier/documents/:id/verify
// ======================================================
const verifyDocument = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const documentId = req.params.id;
        const remarks = req.body.remarks || null;

        const [verifierRows] = await db.execute(
            `SELECT verifier_id
             FROM verifiers
             WHERE user_id = ?`,
            [userId]
        );

        if (verifierRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Verifier not found"
            });
        }

        const verifierId = verifierRows[0].verifier_id;

        const [result] = await db.execute(
            `INSERT INTO document_verifications
                (document_id, verifier_id, verification_status, remarks, verified_at)
             VALUES (?, ?, 'verified', ?, NOW())`,
            [
                documentId,
                verifierId,
                remarks
            ]
        );

        res.status(200).json({
            success: true,
            message: "Document verified successfully",
            verification_id: result.insertId
        });

    } catch (error) {
        console.error("Verify document error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to verify document"
        });
    }
};


// ======================================================
// REJECT DOCUMENT
// PUT /api/verifier/documents/:id/reject
// ======================================================
const rejectDocument = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const documentId = req.params.id;
        const remarks = req.body.remarks;

        if (!remarks) {
            return res.status(400).json({
                success: false,
                message: "Remarks are required when rejecting a document"
            });
        }

        const [verifierRows] = await db.execute(
            `SELECT verifier_id
             FROM verifiers
             WHERE user_id = ?`,
            [userId]
        );

        if (verifierRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Verifier not found"
            });
        }

        const verifierId = verifierRows[0].verifier_id;

        const [result] = await db.execute(
            `INSERT INTO document_verifications
                (document_id, verifier_id, verification_status, remarks, verified_at)
             VALUES (?, ?, 'rejected', ?, NOW())`,
            [
                documentId,
                verifierId,
                remarks
            ]
        );

        res.status(200).json({
            success: true,
            message: "Document rejected successfully",
            verification_id: result.insertId
        });

    } catch (error) {
        console.error("Reject document error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to reject document"
        });
    }
};


// ======================================================
// APPROVE APPLICATION
// PUT /api/verifier/applications/:id/approve
// ======================================================
const approveApplication = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;
        const remarks = req.body.remarks || null;

        await connection.beginTransaction();

        const [applicationRows] = await connection.execute(
            `SELECT a.status
             FROM applications a
             JOIN verification_assignments va
                ON a.application_id = va.application_id
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             WHERE a.application_id = ?
             AND v.user_id = ?`,
            [applicationId, userId]
        );

        if (applicationRows.length === 0) {
            await connection.rollback();

            return res.status(404).json({
                success: false,
                message: "Application not found or not assigned to you"
            });
        }

        const oldStatus = applicationRows[0].status;

        await connection.execute(
            `UPDATE applications
             SET status = 'approved'
             WHERE application_id = ?`,
            [applicationId]
        );

        await connection.execute(
            `INSERT INTO application_status_history
                (application_id, old_status, new_status, changed_by, remarks)
             VALUES (?, ?, 'approved', ?, ?)`,
            [
                applicationId,
                oldStatus,
                userId,
                remarks
            ]
        );

        await connection.execute(
            `UPDATE verification_assignments va
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             SET va.assignment_status = 'completed'
             WHERE va.application_id = ?
             AND v.user_id = ?`,
            [
                applicationId,
                userId
            ]
        );

        await connection.commit();

        res.status(200).json({
            success: true,
            message: "Application approved successfully"
        });

    } catch (error) {
        await connection.rollback();

        console.error("Approve application error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to approve application"
        });

    } finally {
        connection.release();
    }
};


// ======================================================
// REJECT APPLICATION
// PUT /api/verifier/applications/:id/reject
// ======================================================
const rejectApplication = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;
        const remarks = req.body.remarks;

        if (!remarks) {
            return res.status(400).json({
                success: false,
                message: "Remarks are required when rejecting an application"
            });
        }

        await connection.beginTransaction();

        const [applicationRows] = await connection.execute(
            `SELECT a.status
             FROM applications a
             JOIN verification_assignments va
                ON a.application_id = va.application_id
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             WHERE a.application_id = ?
             AND v.user_id = ?`,
            [applicationId, userId]
        );

        if (applicationRows.length === 0) {
            await connection.rollback();

            return res.status(404).json({
                success: false,
                message: "Application not found or not assigned to you"
            });
        }

        const oldStatus = applicationRows[0].status;

        await connection.execute(
            `UPDATE applications
             SET status = 'rejected'
             WHERE application_id = ?`,
            [applicationId]
        );

        await connection.execute(
            `INSERT INTO application_status_history
                (application_id, old_status, new_status, changed_by, remarks)
             VALUES (?, ?, 'rejected', ?, ?)`,
            [
                applicationId,
                oldStatus,
                userId,
                remarks
            ]
        );

        await connection.execute(
            `UPDATE verification_assignments va
             JOIN verifiers v
                ON va.verifier_id = v.verifier_id
             SET va.assignment_status = 'completed'
             WHERE va.application_id = ?
             AND v.user_id = ?`,
            [
                applicationId,
                userId
            ]
        );

        await connection.commit();

        res.status(200).json({
            success: true,
            message: "Application rejected successfully"
        });

    } catch (error) {
        await connection.rollback();

        console.error("Reject application error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to reject application"
        });

    } finally {
        connection.release();
    }
};


// ======================================================
// GET APPLICATION HISTORY
// GET /api/verifier/applications/:id/history
// ======================================================
const getApplicationHistory = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;

        const [rows] = await db.execute(
            `SELECT
                ash.history_id,
                ash.application_id,
                ash.old_status,
                ash.new_status,
                ash.changed_by,
                ash.remarks,
                ash.changed_at,
                u.full_name AS changed_by_name
             FROM application_status_history ash
             JOIN users u
                ON ash.changed_by = u.user_id
             WHERE ash.application_id = ?
             ORDER BY ash.changed_at DESC`,
            [applicationId]
        );

        res.status(200).json({
            success: true,
            data: rows
        });

    } catch (error) {
        console.error("Get application history error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch application history"
        });
    }
};


// ======================================================
// EXPORT CONTROLLERS
// ======================================================

module.exports = {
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
};