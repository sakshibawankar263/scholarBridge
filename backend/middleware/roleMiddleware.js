const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        // User must be authenticated first
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        // Check whether the authenticated user's role
        // is allowed to access this route
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You do not have permission to access this resource"
            });
        }

        // User has the required role
        next();
    };
};

module.exports = roleMiddleware;