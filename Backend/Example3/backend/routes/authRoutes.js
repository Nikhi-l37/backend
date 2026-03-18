const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/refresh", authController.refresh);
router.post("/login", authController.login);
router.post("/register", authController.register);
router.post("/logout", authController.logout);

router.post(
    "/upload-file",
    authMiddleware,
    upload.single("profile"),
    authController.uploadFile
);


router.get("/profile", authMiddleware, authController.getProfile);

// Admin only route
router.get("/admin-dashboard", authMiddleware, roleMiddleware("admin"), (req, res) => {
    res.json({ message: "Welcome Admin! You have access to this special data." });
});


module.exports = router;