const db = require("../config/database");
const bcrypt = require("bcryptjs");

// Get Admin Profile
const getAdminProfile = async (req, res) => {
    try {
        const userId = req.params.user_id;

        const [rows] = await db.query(
            `SELECT 
                u.user_id,
                u.full_name,
                u.email,
                u.role,
                u.account_status,
                a.admin_id,
                a.department,
                a.designation,
                a.access_level
             FROM users u
             INNER JOIN admins a ON u.user_id = a.user_id
             WHERE u.user_id = ?`,
            [userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        res.status(200).json(rows[0]);

    } catch (error) {
        console.error("Error fetching admin profile:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Update Admin Profile
const updateAdminProfile = async (req, res) => {
    try {
        const userId = req.params.user_id;

        const {
            full_name,
            email,
            department,
            designation
        } = req.body;

        await db.query(
            `UPDATE users
             SET full_name = ?, email = ?
             WHERE user_id = ?`,
            [full_name, email, userId]
        );

        await db.query(
            `UPDATE admins
             SET department = ?, designation = ?
             WHERE user_id = ?`,
            [department, designation, userId]
        );

        res.status(200).json({
            message: "Admin profile updated successfully"
        });

    } catch (error) {
        console.error("Error updating admin profile:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// =====================================================
// USER MANAGEMENT - GET USERS
// =====================================================

const getUsers = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                u.user_id,
                u.full_name,
                u.email,
                u.role,
                u.account_status,
                u.created_at,
                (
                    SELECT COUNT(*)
                    FROM applications a
                    WHERE a.student_id = u.user_id
                ) AS application_count
            FROM users u
            ORDER BY u.created_at DESC
        `);

        res.status(200).json(rows);

    } catch (error) {
        console.error("Get users error:", error);

        res.status(500).json({
            message: "Failed to fetch users"
        });
    }
};

const updateUser = async (req, res) => {
    try {
        const { user_id } = req.params;
        const { full_name, email, role } = req.body;

        const [result] = await db.query(
            `UPDATE users
             SET full_name = ?, email = ?, role = ?
             WHERE user_id = ?`,
            [full_name, email, role, user_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully"
        });

    } catch (error) {
        console.error("Update user error:", error);

        res.status(500).json({
            message: "Failed to update user"
        });
    }
};

const updateUserStatus = async (req, res) => {
    try {
        const { user_id } = req.params;
        const { account_status } = req.body;

        const [result] = await db.query(
            `UPDATE users
             SET account_status = ?
             WHERE user_id = ?`,
            [account_status, user_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User status updated successfully"
        });

    } catch (error) {
        console.error("Update user status error:", error);

        res.status(500).json({
            message: "Failed to update user status"
        });
    }
};

const inviteUser = async (req, res) => {
    try {
        const { full_name, email, password, role } = req.body;

        if (!full_name || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const allowedRoles = ["student", "admin", "verifier"];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        const [existingUser] = await db.query(
            "SELECT user_id FROM users WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            `INSERT INTO users
            (full_name, email, password_hash, role, account_status)
            VALUES (?, ?, ?, ?, 'active')`,
            [full_name, email, passwordHash, role]
        );

        res.status(201).json({
            message: "User invited successfully",
            user_id: result.insertId
        });

    } catch (error) {
        console.error("Invite user error:", error);

        res.status(500).json({
            message: "Failed to invite user"
        });
    }
};

const getDashboardStats = async (req, res) => {
    try {

        const [students] = await db.query(`
            SELECT COUNT(*) AS total_students
            FROM users
            WHERE role = 'student'
        `);

        const [scholarships] = await db.query(`
            SELECT COUNT(*) AS active_scholarships
            FROM scholarships
            WHERE status = 'Open'
        `);

        const [applications] = await db.query(`
            SELECT COUNT(*) AS pending_reviews
            FROM applications
            WHERE status IN ('Pending', 'Under Verification')
        `);

        const [approval] = await db.query(`
            SELECT
                COUNT(*) AS total_applications,
                SUM(
                    CASE
                        WHEN status = 'Approved' THEN 1
                        ELSE 0
                    END
                ) AS approved_applications
            FROM applications
        `);

        const totalApplications =
            Number(approval[0].total_applications);

        const approvedApplications =
            Number(approval[0].approved_applications || 0);

        const approvalRate = totalApplications > 0
            ? Math.round(
                (approvedApplications / totalApplications) * 100
            )
            : 0;

        res.json({
            total_students: Number(students[0].total_students),
            active_scholarships: Number(scholarships[0].active_scholarships),
            pending_reviews: Number(applications[0].pending_reviews),
            approval_rate: approvalRate
        });

    } catch (error) {
        console.error("Dashboard stats error:", error);

        res.status(500).json({
            message: "Failed to load dashboard statistics"
        });
    }
};

const getRecentApplications = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                a.application_id,
                u.full_name AS student_name,
                s.scholarship_name,
                a.application_date,
                a.status
            FROM applications a
            JOIN students st
                ON a.student_id = st.student_id
            JOIN users u
                ON st.user_id = u.user_id
            JOIN scholarships s
                ON a.scholarship_id = s.scholarship_id
            ORDER BY a.application_date DESC
            LIMIT 5
        `);

        res.json(rows);

    } catch (error) {
        console.error("Recent applications error:", error);

        res.status(500).json({
            message: "Failed to load recent applications"
        });
    }
};

const getUserStats = async (req, res) => {
    try {
        const [totalUsers] = await db.query(`
            SELECT COUNT(*) AS total_users
            FROM users
        `);

        const [students] = await db.query(`
            SELECT COUNT(*) AS total_students
            FROM users
            WHERE role = 'student'
        `);

        const [verifiers] = await db.query(`
            SELECT COUNT(*) AS total_verifiers
            FROM users
            WHERE role = 'verifier'
        `);

        const [activeToday] = await db.query(`
    SELECT COUNT(*) AS active_today
    FROM users
    WHERE account_status = 'active'
`);

        res.status(200).json({
            total_users: Number(totalUsers[0].total_users),
            total_students: Number(students[0].total_students),
            total_verifiers: Number(verifiers[0].total_verifiers),
            active_today: Number(activeToday[0].active_today)
        });

    } catch (error) {
        console.error("User stats error:", error);

        res.status(500).json({
            message: "Failed to load user statistics"
        });
    }
};

const getReportsStats = async (req, res) => {
    try {
        const [total] = await db.query(`
            SELECT COUNT(*) AS total_applications
            FROM applications
        `);

        const [approved] = await db.query(`
            SELECT COUNT(*) AS total_approved
            FROM applications
            WHERE status = 'Approved'
        `);

        const [disbursed] = await db.query(`
            SELECT COALESCE(SUM(s.amount), 0) AS disbursed
            FROM applications a
            JOIN scholarships s
                ON a.scholarship_id = s.scholarship_id
            WHERE a.status = 'Approved'
        `);

        const [process] = await db.query(`
            SELECT COALESCE(
                AVG(
                    TIMESTAMPDIFF(
                        DAY,
                        application_date,
                        updated_at
                    )
                ),
                0
            ) AS avg_process
            FROM applications
            WHERE status IN ('Approved', 'Rejected')
        `);

        res.json({
            total_applications: Number(total[0].total_applications),
            total_approved: Number(approved[0].total_approved),
            disbursed: Number(disbursed[0].disbursed),
            avg_process: Number(
                Number(process[0].avg_process || 0).toFixed(1)
            )
        });

    } catch (error) {
        console.error("Reports stats error:", error);

        res.status(500).json({
            message: "Failed to load reports statistics"
        });
    }
};

const getWeeklyVerificationStats = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                DATE_FORMAT(application_date, '%a') AS day,
                COUNT(*) AS total_verifications
            FROM applications
            WHERE application_date >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
            GROUP BY DATE(application_date), DATE_FORMAT(application_date, '%a')
            ORDER BY DATE(application_date)
        `);

        res.status(200).json(rows);

    } catch (error) {
        console.error("Weekly verification stats error:", error);

        res.status(500).json({
            message: "Failed to load weekly verification statistics"
        });
    }
};


module.exports = {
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
};