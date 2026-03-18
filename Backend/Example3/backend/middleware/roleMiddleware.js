const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        // req.user is set by authMiddleware
        if (!req.user || !req.user.role) {
            return res.status(403).json({ message: "Access denied. No role provided." });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access denied. You do not have permission." });
        }

        next();
    };
};

module.exports = roleMiddleware;
