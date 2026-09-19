const db = require("../config/database");

const getStudentDashboard = async (req, res) => {
  try {
    const userId = req.user.user_id;

    // -----------------------------------------
    // 1. Student details
    // -----------------------------------------
    const [studentRows] = await db.execute(`
      SELECT
        s.student_id,
        u.full_name,
        u.email
      FROM students s
      INNER JOIN users u ON s.user_id = u.user_id
      WHERE s.user_id = ?
    `, [userId]);

    if (studentRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    const student = studentRows[0];


    // -----------------------------------------
    // 2. Application overview
    // -----------------------------------------
    const [applicationRows] = await db.execute(`
      SELECT
        COUNT(*) AS total_applications,
        SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) AS pending_applications,
        SUM(CASE WHEN status = 'Approved' THEN 1 ELSE 0 END) AS approved_applications
      FROM applications a
      INNER JOIN students s
        ON a.student_id = s.student_id
      WHERE s.user_id = ?
    `, [userId]);

    const applications = applicationRows[0];


    // -----------------------------------------
    // 3. Current scholarship application
    // -----------------------------------------
   const [trackerRows] = await db.execute(`
  SELECT
    a.application_id,
    a.status AS application_status,

    sch.scholarship_id,
    sch.scholarship_name,
    sch.amount,
    sch.application_end_date

  FROM applications a

  INNER JOIN students st
    ON a.student_id = st.student_id

  INNER JOIN scholarships sch
    ON a.scholarship_id = sch.scholarship_id

  WHERE st.user_id = ?

  ORDER BY a.created_at DESC

  LIMIT 1
`, [userId]);


    console.log("TRACKER ROWS:", trackerRows);

let tracker = null;

    if (trackerRows.length > 0) {

      const currentApplication = trackerRows[0];


      // -----------------------------------------
      // 4. Get latest application status
      // -----------------------------------------
      const [historyRows] = await db.execute(`
        SELECT
          new_status,
          changed_at
        FROM application_status_history
        WHERE application_id = ?
        ORDER BY changed_at DESC
        LIMIT 1
      `, [currentApplication.application_id]);


      const latestStatus =
        historyRows.length > 0
          ? historyRows[0].new_status
          : currentApplication.application_status;


      // -----------------------------------------
      // 5. Prepare tracker data
      // -----------------------------------------
      tracker = {
        application_id: currentApplication.application_id,

        scholarship_id: currentApplication.scholarship_id,

        scholarship_name: currentApplication.scholarship_name,

        amount: currentApplication.amount,

        application_deadline: currentApplication.application_end_date,
        status: latestStatus
      };
    }

console.log("FINAL TRACKER:", tracker);
    // -----------------------------------------
    // 6. Final response
    // -----------------------------------------
    res.status(200).json({
      success: true,

      message: "Student dashboard fetched successfully",

      data: {

        student: {
          student_id: student.student_id,
          full_name: student.full_name,
          email: student.email
        },

        overview: {
          total_applications:
            Number(applications.total_applications || 0),

          pending_applications:
            Number(applications.pending_applications || 0),

          approved_applications:
            Number(applications.approved_applications || 0)
        },

        tracker: tracker
      }
    });

  } catch (error) {

    console.error(
      "Get student dashboard error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch student dashboard"
    });
  }
};

// Get logged-in student's profile
const getStudentProfile = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const [rows] = await db.execute(
            `
            SELECT
                s.student_id,
                s.user_id,
                u.full_name,
                u.email,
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
                s.academic_percentage
            FROM students s
            INNER JOIN users u
                ON s.user_id = u.user_id
            WHERE s.user_id = ?
            `,
            [userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student profile fetched successfully",
            data: rows[0]
        });

    } catch (error) {
        console.error("Get student profile error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch student profile"
        });
    }
};

const getStudentApplications = async (req, res) => {
  try {
    const userId = req.user.user_id;

    const [rows] = await db.execute(`
      SELECT
        a.application_id,
        a.application_date,
        a.status,
        a.remarks,

        s.student_id,

        sch.scholarship_id,
        sch.scholarship_name,
        sch.provider_name,
        sch.amount,
        sch.application_end_date

      FROM applications a

      INNER JOIN students s
        ON a.student_id = s.student_id

      INNER JOIN scholarships sch
        ON a.scholarship_id = sch.scholarship_id

      WHERE s.user_id = ?

      ORDER BY a.created_at DESC
    `, [userId]);

    res.status(200).json({
      success: true,
      message: "Student applications fetched successfully",
      data: rows
    });

  } catch (error) {
    console.error("Get student applications error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch student applications"
    });
  }
};

const getStudentScholarships = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT
        sch.scholarship_id,
        sch.scholarship_name,
        sch.provider_name,
        sch.description,
        sch.amount,
        sch.application_start_date,
        sch.application_end_date,
        sch.status,

        sc.category_id,
        sc.category_name,

        ec.minimum_percentage,
        ec.maximum_family_income,
        ec.eligible_category,
        ec.eligible_gender,
        ec.eligible_course,
        ec.age_limit

      FROM scholarships sch

      LEFT JOIN scholarship_categories sc
        ON sch.category_id = sc.category_id

      LEFT JOIN eligibility_criteria ec
        ON sch.scholarship_id = ec.scholarship_id

      WHERE sch.status = 'Open'

      ORDER BY sch.application_end_date ASC
    `);

    res.status(200).json({
      success: true,
      message: "Scholarships fetched successfully",
      data: rows
    });

  } catch (error) {
    console.error("Get student scholarships error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch scholarships"
    });
  }
};

const submitStudentApplication = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const userId = req.user.user_id;
        const scholarshipId = Number(req.body.scholarship_id);

        if (!scholarshipId) {
            return res.status(400).json({
                success: false,
                message: "Scholarship is required"
            });
        }

        const files = req.files;

        if (
            !files ||
            !files.marksheet ||
            !files.income_certificate ||
            !files.aadhaar_card
        ) {
            return res.status(400).json({
                success: false,
                message: "All required documents must be uploaded"
            });
        }

        const marksheet =
            files.marksheet[0];

        const incomeCertificate =
            files.income_certificate[0];

        const aadhaarCard =
            files.aadhaar_card[0];

        const [studentRows] = await connection.execute(
            `
            SELECT student_id
            FROM students
            WHERE user_id = ?
            `,
            [userId]
        );

        if (studentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const studentId =
            studentRows[0].student_id;

        const [scholarshipRows] =
            await connection.execute(
                `
                SELECT scholarship_id
                FROM scholarships
                WHERE scholarship_id = ?
                  AND status = 'Open'
                `,
                [scholarshipId]
            );

        if (scholarshipRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Scholarship is not available"
            });
        }

        const [existingApplications] =
            await connection.execute(
                `
                SELECT application_id
                FROM applications
                WHERE student_id = ?
                  AND scholarship_id = ?
                `,
                [
                    studentId,
                    scholarshipId
                ]
            );

        if (existingApplications.length > 0) {
            return res.status(409).json({
                success: false,
                message:
                    "You have already applied for this scholarship"
            });
        }

        const [documentTypes] =
            await connection.execute(
                `
                SELECT
                    document_type_id,
                    document_type_name
                FROM document_types
                WHERE document_type_name IN (
                    'Marksheet',
                    'Income Certificate',
                    'Aadhaar Card'
                )
                `
            );

        const documentTypeMap = {};

        documentTypes.forEach((item) => {
            documentTypeMap[
                item.document_type_name
            ] = item.document_type_id;
        });

        if (
            !documentTypeMap["Marksheet"] ||
            !documentTypeMap["Income Certificate"] ||
            !documentTypeMap["Aadhaar Card"]
        ) {
            return res.status(500).json({
                success: false,
                message:
                    "Required document types are not configured"
            });
        }

        await connection.beginTransaction();

        const [applicationResult] =
            await connection.execute(
                `
                INSERT INTO applications
                (
                    student_id,
                    scholarship_id,
                    application_date,
                    status,
                    remarks
                )
                VALUES
                (
                    ?,
                    ?,
                    CURDATE(),
                    'Pending',
                    'Application submitted and awaiting verification'
                )
                `,
                [
                    studentId,
                    scholarshipId
                ]
            );

        const applicationId =
            applicationResult.insertId;

        await connection.execute(
            `
            INSERT INTO documents
            (
                application_id,
                document_type_id,
                file_name,
                file_path
            )
            VALUES
            (?, ?, ?, ?),
            (?, ?, ?, ?),
            (?, ?, ?, ?)
            `,
            [
                applicationId,
                documentTypeMap["Marksheet"],
                marksheet.originalname,
                `uploads/documents/${marksheet.filename}`,

                applicationId,
                documentTypeMap["Income Certificate"],
                incomeCertificate.originalname,
                `uploads/documents/${incomeCertificate.filename}`,

                applicationId,
                documentTypeMap["Aadhaar Card"],
                aadhaarCard.originalname,
                `uploads/documents/${aadhaarCard.filename}`
            ]
        );

        const [verifierRows] =
            await connection.execute(
                `
                SELECT verifier_id
                FROM verifiers
                ORDER BY verifier_id ASC
                LIMIT 1
                `
            );

        if (verifierRows.length === 0) {
            throw new Error(
                "No verifier is available for assignment"
            );
        }

        const verifierId =
            verifierRows[0].verifier_id;

        await connection.execute(
            `
            INSERT INTO verification_assignments
            (
                application_id,
                verifier_id,
                assignment_status
            )
            VALUES
            (?, ?, 'Assigned')
            `,
            [
                applicationId,
                verifierId
            ]
        );

        const [documentRows] =
            await connection.execute(
                `
                SELECT document_id
                FROM documents
                WHERE application_id = ?
                ORDER BY document_id ASC
                `,
                [applicationId]
            );

        for (const document of documentRows) {
            await connection.execute(
                `
                INSERT INTO document_verifications
                (
                    document_id,
                    verifier_id,
                    verification_status,
                    remarks
                )
                VALUES
                (
                    ?,
                    ?,
                    'Pending',
                    'Document pending verification'
                )
                `,
                [
                    document.document_id,
                    verifierId
                ]
            );
        }

        await connection.execute(
            `
            INSERT INTO application_status_history
            (
                application_id,
                old_status,
                new_status,
                changed_by,
                remarks
            )
            VALUES
            (
                ?,
                NULL,
                'Pending',
                ?,
                'Application submitted and sent for verification'
            )
            `,
            [
                applicationId,
                userId
            ]
        );

        await connection.commit();

        return res.status(201).json({
            success: true,
            message:
                "Application submitted successfully and sent for verification",
            data: {
                application_id: applicationId,
                status: "Pending",
                verifier_id: verifierId
            }
        });

    } catch (error) {
        await connection.rollback();

        console.error(
            "Submit student application error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                error.message ||
                "Failed to submit application"
        });

    } finally {
        connection.release();
    }
};

module.exports = {
  getStudentProfile,
  getStudentDashboard,
  getStudentApplications,
  getStudentScholarships,
  submitStudentApplication
};