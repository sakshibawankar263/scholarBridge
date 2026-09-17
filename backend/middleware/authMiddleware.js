const jwt = require("jsonwebtoken");

const db = require("../config/database");

const authMiddleware = async (req, res, next) => {
    try {
        // Check Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required"
            });
        }

        // Extract token from "Bearer <token>"
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required"
            });
        }

        // JWT secret must be configured
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            console.error("JWT_SECRET is not configured");

            return res.status(500).json({
                success: false,
                message: "Server authentication configuration error"
            });
        }

        // Verify JWT
        let decoded;

        try {
            decoded = jwt.verify(token, secret);
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(401).json({
                    success: false,
                    message: "Authentication token has expired"
                });
            }

            return res.status(401).json({
                success: false,
                message: "Invalid authentication token"
            });
        }

        // Make sure the token contains a user ID
        if (!decoded.user_id) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token"
            });
        }

        /*
         * Check the current user in the database.
         *
         * This is important because a token may still be valid
         * even after an account has been suspended or deactivated.
         */
        const [users] = await db.execute(
            `SELECT
                user_id,
                full_name,
                email,
                role,
                account_status
             FROM users
             WHERE user_id = ?
             LIMIT 1`,
            [decoded.user_id]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "User account not found"
            });
        }

        const user = users[0];

        // Only Active accounts can access protected routes
        if (user.account_status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Your account is not active"
            });
        }

        /*
         * Store the authenticated user in req.user.
         *
         * Controllers and roleMiddleware can use this
         * information for the remainder of the request.
         */
        req.user = {
            user_id: user.user_id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
            account_status: user.account_status
        };

        next();

    } catch (error) {
        console.error("Authentication middleware error:", error);

        return res.status(500).json({
            success: false,
            message: "Authentication service error"
        });
    }
};

module.exports = authMiddleware;