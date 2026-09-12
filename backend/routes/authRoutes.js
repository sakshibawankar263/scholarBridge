const express = require("express");

const {
    register,
    login,
    getCurrentUser,
    logout
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/*
 * POST /api/auth/register
 *
 * Creates a new Student account.
 * Public route.
 */
router.post("/register", register);

/*
 * POST /api/auth/login
 *
 * Authenticates an existing user and returns a JWT.
 * Public route.
 */
router.post("/login", login);

/*
 * GET /api/auth/me
 *
 * Returns the currently authenticated user's information.
 * Protected route.
 */
router.get("/me", authMiddleware, getCurrentUser);

/*
 * POST /api/auth/logout
 *
 * Protected route.
 * Since JWT authentication is stateless, the client
 * removes the token after receiving the successful response.
 */
router.post("/logout", authMiddleware, logout);

module.exports = router;