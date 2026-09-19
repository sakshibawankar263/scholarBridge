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

module.exports = {
  getStudentProfile,
  getStudentDashboard,
  getStudentApplications,
  getStudentScholarships
};