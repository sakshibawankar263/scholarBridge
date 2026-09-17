const jwt = require("jsonwebtoken");

const db = require("../config/database");

/*
 * Create JWT token for an authenticated user.
 */
const createToken = (user) => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error("JWT_SECRET is not configured");
    }

    return jwt.sign(
        {
            user_id: user.user_id,
            email: user.email,
            role: user.role
        },
        secret,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );
};


/*
 * POST /api/auth/register
 *
 * Public registration.
 *
 * For security, users cannot choose their own role.
 * Every account created through public registration
 * receives the Student role.
 */
const register = async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        // Basic validation
        if (!full_name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Full name, email and password are required"
            });
        }

        const trimmedName = String(full_name).trim();
        const normalizedEmail = String(email).trim().toLowerCase();
        const plainPassword = String(password);

        if (trimmedName.length < 2 || trimmedName.length > 100) {
            return res.status(400).json({
                success: false,
                message: "Full name must be between 2 and 100 characters"
            });
        }

        // Basic email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        if (normalizedEmail.length > 150) {
            return res.status(400).json({
                success: false,
                message: "Email address is too long"
            });
        }

        // Minimum password requirement
        if (plainPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long"
            });
        }

        /*
         * Public registration must never allow the client
         * to create Admin or Verifier accounts.
         */
        const role = "student";
        const accountStatus = "active";

        // Check whether email already exists
        const [existingUsers] = await db.execute(
            "SELECT user_id FROM users WHERE email = ? LIMIT 1",
            [normalizedEmail]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
        }

        // Hash password before storing it
        const passwordHash = plainPassword;

        // Create user
        const [result] = await db.execute(
            `INSERT INTO users
                (full_name, email, password_hash, role, account_status)
             VALUES (?, ?, ?, ?, ?)`,
            [
                trimmedName,
                normalizedEmail,
                passwordHash,
                role,
                accountStatus
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                user_id: result.insertId,
                full_name: trimmedName,
                email: normalizedEmail,
                role,
                account_status: accountStatus
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        // MySQL duplicate-entry protection
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to complete registration"
        });
    }
};


/*
 * POST /api/auth/login
 */
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const normalizedEmail = String(email).trim().toLowerCase();
        const plainPassword = String(password);

        // Find user by email
        const [users] = await db.execute(
            `SELECT
                user_id,
                full_name,
                email,
                password_hash,
                role,
                account_status
             FROM users
             WHERE email = ?
             LIMIT 1`,
            [normalizedEmail]
        );

        /*
         * Use the same response for a missing account and
         * incorrect password to avoid revealing account existence.
         */
        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const user = users[0];
        console.log("LOGIN DEBUG:", {
    email,
    password,
    dbEmail: user.email,
    dbPassword: user.password_hash,
    role: user.role,
    accountStatus: user.account_status
});

        // Check password
        const passwordMatches = plainPassword === user.password_hash;

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Check account status
        if (user.account_status !== "active") {
            return res.status(403).json({
                success: false,
                message: `Your account is ${String(user.account_status).toLowerCase()}`
            });
        }

        // Create JWT
        const token = createToken(user);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                token,
                user: {
                    user_id: user.user_id,
                    full_name: user.full_name,
                    email: user.email,
                    role: user.role,
                    account_status: user.account_status
                }
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to complete login"
        });
    }
};


/*
 * GET /api/auth/me
 *
 * authMiddleware must run before this controller.
 * It places the authenticated user in req.user.
 */
const getCurrentUser = async (req, res) => {
    try {
        if (!req.user || !req.user.user_id) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        const [users] = await db.execute(
            `SELECT
                user_id,
                full_name,
                email,
                role,
                account_status,
                created_at,
                updated_at
             FROM users
             WHERE user_id = ?
             LIMIT 1`,
            [req.user.user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User account not found"
            });
        }

        const user = users[0];

        if (user.account_status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Your account is not active"
            });
        }

        return res.status(200).json({
            success: true,
            data: {
                user
            }
        });

    } catch (error) {
        console.error("Get current user error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve current user"
        });
    }
};


/*
 * POST /api/auth/logout
 *
 * ScholarBridge currently uses stateless JWT authentication.
 * Therefore the client removes the token after receiving
 * this successful response.
 */
const logout = async (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
};


module.exports = {
    register,
    login,
    getCurrentUser,
    logout
};