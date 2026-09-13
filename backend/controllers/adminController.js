const db = require("../config/database");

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


module.exports = {
    getAdminProfile,
    updateAdminProfile
};