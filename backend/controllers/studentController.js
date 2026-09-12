const db = require("../config/database");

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

module.exports = {
    getStudentProfile
};