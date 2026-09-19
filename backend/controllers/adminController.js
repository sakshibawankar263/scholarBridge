const db = require("../config/database");
const bcrypt = require("bcrypt");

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

module.exports = {
    getAdminProfile,
    updateAdminProfile,
    getUsers,
    updateUser,
    updateUserStatus,
    inviteUser
};