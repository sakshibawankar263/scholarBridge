const db = require("../config/database");


/* =========================================================
   GET VERIFIER PROFILE
   GET /api/verifier/profile
========================================================= */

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
                v.created_at,
                v.updated_at,
                u.full_name,
                u.email,
                u.role,
                u.account_status
             FROM verifiers v
             INNER JOIN users u
                ON v.user_id = u.user_id
             WHERE v.user_id = ?
             LIMIT 1`,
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


/* =========================================================
   UPDATE VERIFIER PROFILE
   PUT /api/verifier/profile
========================================================= */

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
             SET
                verifier_name = COALESCE(?, verifier_name),
                department = COALESCE(?, department),
                designation = COALESCE(?, designation),
                contact_number = COALESCE(?, contact_number)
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


/* =========================================================
   GET APPLICATIONS
   GET /api/verifier/applications
========================================================= */

const getApplications = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const [verifiers] = await db.execute(
            `SELECT verifier_id
             FROM verifiers
             WHERE user_id = ?
             LIMIT 1`,
            [userId]
        );

        if (verifiers.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Verifier profile not found"
            });
        }

        const verifierId = verifiers[0].verifier_id;

        const [applications] = await db.execute(
            `SELECT
                a.application_id,
                a.application_date,
                a.status AS application_status,
                a.remarks,

                (
                    SELECT ash.changed_at
                    FROM application_status_history ash
                    WHERE ash.application_id = a.application_id
                      AND ash.new_status IN ('Approved', 'Rejected')
                    ORDER BY ash.changed_at DESC
                    LIMIT 1
                ) AS reviewed_on,

                va.assignment_id,
                va.assigned_at,
                va.assignment_status,

                s.student_id,
                s.course,
                s.academic_percentage AS marks,
                s.annual_income,
                s.bank_account,

                u.full_name AS student_name,
                u.email AS student_email,

                vu.full_name AS verifier_name,

                sc.scholarship_id,
                sc.scholarship_name,
                sc.provider_name,
                sc.amount

             FROM verification_assignments va

             INNER JOIN applications a
                ON va.application_id = a.application_id

             INNER JOIN students s
                ON a.student_id = s.student_id

             INNER JOIN users u
                ON s.user_id = u.user_id

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             INNER JOIN users vu
                ON v.user_id = vu.user_id

             INNER JOIN scholarships sc
                ON a.scholarship_id = sc.scholarship_id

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
        console.error("Get applications error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch applications"
        });
    }
};


/* =========================================================
   GET APPLICATION DETAILS
   GET /api/verifier/applications/:id
========================================================= */

const getApplicationById = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;

        const [rows] = await db.execute(
            `SELECT
                a.application_id,
                a.application_date,
                a.status AS application_status,
                a.remarks,
                a.created_at,
                a.updated_at,

                va.assignment_id,
                va.assigned_at,
                va.assignment_status,

                s.student_id,
                s.phone_number,
                s.date_of_birth,
                s.gender,
                s.address,
                s.city,
                s.state,
                s.pincode,
                s.college_name,
                s.course,
                s.branch,
                s.year_of_study,
                s.academic_percentage,

                u.user_id,
                u.full_name AS student_name,
                u.email AS student_email,

                vu.full_name AS verifier_name,

                sc.scholarship_id,
                sc.scholarship_name,
                sc.provider_name,
                sc.description AS scholarship_description,
                sc.amount,
                sc.application_start_date,
                sc.application_end_date,
                sc.status AS scholarship_status

             FROM verification_assignments va 

INNER JOIN verifiers v 
    ON va.verifier_id = v.verifier_id 

INNER JOIN applications a 
    ON va.application_id = a.application_id 

INNER JOIN students s 
    ON a.student_id = s.student_id 

INNER JOIN users u 
    ON s.user_id = u.user_id 

INNER JOIN users vu 
    ON v.user_id = vu.user_id 

INNER JOIN scholarships sc 
    ON a.scholarship_id = sc.scholarship_id

             WHERE va.application_id = ?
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
        console.error("Get application details error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch application details"
        });
    }
};


/* =========================================================
   GET ASSIGNMENTS
   GET /api/verifier/assignments
========================================================= */

const getAssignments = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const [assignments] = await db.execute(
            `SELECT
                va.assignment_id,
                va.application_id,
                va.assigned_at,
                va.assignment_status,

                a.status AS application_status,

                u.full_name AS student_name,
                u.email AS student_email,

                sc.scholarship_name,
                sc.provider_name

             FROM verification_assignments va

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             INNER JOIN applications a
                ON va.application_id = a.application_id

             INNER JOIN students s
                ON a.student_id = s.student_id

             INNER JOIN users u
                ON s.user_id = u.user_id

             INNER JOIN scholarships sc
                ON a.scholarship_id = sc.scholarship_id

             WHERE v.user_id = ?

             ORDER BY va.assigned_at DESC`,
            [userId]
        );

        res.status(200).json({
            success: true,
            count: assignments.length,
            data: assignments
        });

    } catch (error) {
        console.error("Get assignments error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch assignments"
        });
    }
};


/* =========================================================
   UPDATE ASSIGNMENT
   PUT /api/verifier/assignments/:id
========================================================= */

const updateAssignment = async (req, res) => {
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

             INNER JOIN verifiers v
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
            message: "Assignment updated successfully"
        });

    } catch (error) {
        console.error("Update assignment error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update assignment"
        });
    }
};


/* =========================================================
   GET APPLICATION DOCUMENTS
   GET /api/verifier/applications/:id/documents
========================================================= */

const getApplicationDocuments = async (req, res) => {
    console.log("🔥 GET APPLICATION DOCUMENTS CONTROLLER CALLED");
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;

        console.log("DOCUMENT DEBUG:", {
            userId,
            applicationId
        });

        const [documents] = await db.execute(
            `SELECT 
                d.document_id,
                d.application_id,
                d.document_type_id,
                dt.document_type_name,
                dt.description AS document_description,
                dt.is_required,
                d.file_name,
                d.file_path,
                d.uploaded_at,
                dv.document_verification_id,
                dv.verification_status,
                dv.remarks AS verification_remarks,
                dv.verified_at
            FROM documents d
            INNER JOIN document_types dt
                ON d.document_type_id = dt.document_type_id
            INNER JOIN verification_assignments va
                ON d.application_id = va.application_id
            INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id
            LEFT JOIN document_verifications dv
                ON d.document_id = dv.document_id
                AND dv.verifier_id = v.verifier_id
            WHERE d.application_id = ?
            AND v.user_id = ?
            ORDER BY d.uploaded_at DESC`,
            [applicationId, userId]
        );

        console.log("DOCUMENTS FOUND:", documents);

        return res.status(200).json({
            success: true,
            count: documents.length,
            data: documents
        });

    } catch (error) {
    console.log("🔥🔥🔥 DOCUMENT ERROR START 🔥🔥🔥");
    console.log(error);
    console.log("MESSAGE:", error.message);
    console.log("CODE:", error.code);
    console.log("SQL:", error.sql);
    console.log("🔥🔥🔥 DOCUMENT ERROR END 🔥🔥🔥");

    return res.status(500).json({
        success: false,
        message: "Failed to fetch application documents",
        error: error.message || "Unknown error",
        code: error.code || "UNKNOWN"
    });
}
};


/* =========================================================
   VERIFY DOCUMENT
   PUT /api/verifier/documents/:id/verify
========================================================= */

const verifyDocument = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const documentId = req.params.id;
        const { remarks } = req.body;

        const [documents] = await db.execute(
            `SELECT
                d.document_id,
                v.verifier_id

             FROM documents d

             INNER JOIN verification_assignments va
                ON d.application_id = va.application_id

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             WHERE d.document_id = ?
             AND v.user_id = ?`,
            [
                documentId,
                userId
            ]
        );

        if (documents.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Document not found or not assigned to you"
            });
        }

        const verifierId = documents[0].verifier_id;

        const [existing] = await db.execute(
            `SELECT document_verification_id
             FROM document_verifications
             WHERE document_id = ?
             AND verifier_id = ?
             LIMIT 1`,
            [
                documentId,
                verifierId
            ]
        );

        if (existing.length > 0) {

            await db.execute(
                `UPDATE document_verifications
                 SET
                    verification_status = 'verified',
                    remarks = ?,
                    verified_at = CURRENT_TIMESTAMP
                 WHERE document_verification_id = ?`,
                [
                    remarks || null,
                    existing[0].document_verification_id
                ]
            );

        } else {

            await db.execute(
                `INSERT INTO document_verifications
                (
                    document_id,
                    verifier_id,
                    verification_status,
                    remarks,
                    verified_at
                )
                VALUES (?, ?, 'verified', ?, CURRENT_TIMESTAMP)`,
                [
                    documentId,
                    verifierId,
                    remarks || null
                ]
            );
        }

        res.status(200).json({
            success: true,
            message: "Document verified successfully"
        });

    } catch (error) {
        console.error("Verify document error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to verify document"
        });
    }
};


/* =========================================================
   REJECT DOCUMENT
   PUT /api/verifier/documents/:id/reject
========================================================= */

const rejectDocument = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const documentId = req.params.id;
        const { remarks } = req.body;

        if (!remarks || !remarks.trim()) {
            return res.status(400).json({
                success: false,
                message: "Rejection remarks are required"
            });
        }

        const [documents] = await db.execute(
            `SELECT
                d.document_id,
                v.verifier_id

             FROM documents d

             INNER JOIN verification_assignments va
                ON d.application_id = va.application_id

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             WHERE d.document_id = ?
             AND v.user_id = ?`,
            [
                documentId,
                userId
            ]
        );

        if (documents.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Document not found or not assigned to you"
            });
        }

        const verifierId = documents[0].verifier_id;

        const [existing] = await db.execute(
            `SELECT document_verification_id
             FROM document_verifications
             WHERE document_id = ?
             AND verifier_id = ?
             LIMIT 1`,
            [
                documentId,
                verifierId
            ]
        );

        if (existing.length > 0) {

            await db.execute(
                `UPDATE document_verifications
                 SET
                    verification_status = 'rejected',
                    remarks = ?,
                    verified_at = CURRENT_TIMESTAMP
                 WHERE document_verification_id = ?`,
                [
                    remarks.trim(),
                    existing[0].document_verification_id
                ]
            );

        } else {

            await db.execute(
                `INSERT INTO document_verifications
                (
                    document_id,
                    verifier_id,
                    verification_status,
                    remarks,
                    verified_at
                )
                VALUES (?, ?, 'rejected', ?, CURRENT_TIMESTAMP)`,
                [
                    documentId,
                    verifierId,
                    remarks.trim()
                ]
            );
        }

        res.status(200).json({
            success: true,
            message: "Document rejected successfully"
        });

    } catch (error) {
        console.error("Reject document error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to reject document"
        });
    }
};


/* =========================================================
   APPROVE APPLICATION
   PUT /api/verifier/applications/:id/approve
========================================================= */

const approveApplication = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;
        const { remarks } = req.body;

        const [applications] = await db.execute(
            `SELECT
                a.application_id,
                a.status

             FROM applications a

             INNER JOIN verification_assignments va
                ON a.application_id = va.application_id

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             WHERE a.application_id = ?
             AND v.user_id = ?`,
            [
                applicationId,
                userId
            ]
        );

        if (applications.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Application not found or not assigned to you"
            });
        }

        const oldStatus = applications[0].status;

        if (oldStatus === "Approved") {
            return res.status(400).json({
                success: false,
                message: "Application is already approved"
            });
        }

        await db.execute(
            `UPDATE applications
             SET
                status = 'Approved',
                remarks = ?
             WHERE application_id = ?`,
            [
                remarks || null,
                applicationId
            ]
        );

        await db.execute(
            `INSERT INTO application_status_history
            (
                application_id,
                old_status,
                new_status,
                changed_by,
                remarks
            )
            VALUES (?, ?, 'Approved', ?, ?)`,
            [
                applicationId,
                oldStatus,
                userId,
                remarks || null
            ]
        );

        await db.execute(
            `UPDATE verification_assignments va

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             SET va.assignment_status = 'completed'

             WHERE va.application_id = ?
             AND v.user_id = ?`,
            [
                applicationId,
                userId
            ]
        );

        res.status(200).json({
            success: true,
            message: "Application approved successfully"
        });

    } catch (error) {
        console.error("Approve application error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to approve application"
        });
    }
};


/* =========================================================
   REJECT APPLICATION
   PUT /api/verifier/applications/:id/reject
========================================================= */

const rejectApplication = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;
        const { remarks } = req.body;

        if (!remarks || !remarks.trim()) {
            return res.status(400).json({
                success: false,
                message: "Rejection remarks are required"
            });
        }

        const [applications] = await db.execute(
            `SELECT
                a.application_id,
                a.status

             FROM applications a

             INNER JOIN verification_assignments va
                ON a.application_id = va.application_id

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             WHERE a.application_id = ?
             AND v.user_id = ?`,
            [
                applicationId,
                userId
            ]
        );

        if (applications.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Application not found or not assigned to you"
            });
        }

        const oldStatus = applications[0].status;

        if (oldStatus === "Rejected") {
            return res.status(400).json({
                success: false,
                message: "Application is already rejected"
            });
        }

        await db.execute(
            `UPDATE applications
             SET
                status = 'Rejected',
                remarks = ?
             WHERE application_id = ?`,
            [
                remarks.trim(),
                applicationId
            ]
        );

        await db.execute(
            `INSERT INTO application_status_history
            (
                application_id,
                old_status,
                new_status,
                changed_by,
                remarks
            )
            VALUES (?, ?, 'Rejected', ?, ?)`,
            [
                applicationId,
                oldStatus,
                userId,
                remarks.trim()
            ]
        );

        await db.execute(
            `UPDATE verification_assignments va

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             SET va.assignment_status = 'completed'

             WHERE va.application_id = ?
             AND v.user_id = ?`,
            [
                applicationId,
                userId
            ]
        );

        res.status(200).json({
            success: true,
            message: "Application rejected successfully"
        });

    } catch (error) {
        console.error("Reject application error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to reject application"
        });
    }
};


/* =========================================================
   GET APPLICATION HISTORY
   GET /api/verifier/applications/:id/history
========================================================= */

const getApplicationHistory = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const applicationId = req.params.id;

        const [history] = await db.execute(
            `SELECT
                ash.history_id,
                ash.application_id,
                ash.old_status,
                ash.new_status,
                ash.remarks,
                ash.changed_at,

                u.user_id,
                u.full_name AS changed_by_name,
                u.email AS changed_by_email

             FROM application_status_history ash

             INNER JOIN users u
                ON ash.changed_by = u.user_id

             INNER JOIN verification_assignments va
                ON ash.application_id = va.application_id

             INNER JOIN verifiers v
                ON va.verifier_id = v.verifier_id

             WHERE ash.application_id = ?
             AND v.user_id = ?

             ORDER BY ash.changed_at DESC`,
            [
                applicationId,
                userId
            ]
        );

        res.status(200).json({
            success: true,
            count: history.length,
            data: history
        });

    } catch (error) {
        console.error("Get application history error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch application history"
        });
    }
};


module.exports = {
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
};