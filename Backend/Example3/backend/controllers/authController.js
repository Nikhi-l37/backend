const jwt = require("jsonwebtoken");
const pool = require('../config/db');
const bcrypt = require('bcrypt');
const sendEmail = require('../utils/sendEmail');



// const users = [
//     { id: 1, username: "nikhil", password: "12345" },
//     {id: 1, username: "jeevan", password: "123456" }
// ];

function generateAccessToken(user) {
    return jwt.sign(
        { id: user.id, name: user.name, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "5m" }
    );
}

const generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user.id, name: user.name, role: user.role },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "1d" }
    );
};



const register = async (req, res) => {
    const { name, age, password, role } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        console.log(req.body);

        const result = await pool.query(
            'INSERT INTO users (name,age, password,role) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, age, hashedPassword, role]
        );

        // --- NEW: Nodemailer Alert ---
        // Since we don't have user emails in the DB yet, we will
        // hardcode this to send an "Admin Alert" to yourself!
        try {
            await sendEmail({
                email: process.env.EMAIL_USER, // Sends it back to your own email address
                subject: "New User Alert! 🚀",
                message: `Hello! A new user named ${name} just registered in your app with the role: ${role}.`
            });
            console.log("Welcome email sent successfully!");
        } catch (emailError) {
            console.log("Email failed to send:", emailError);
        }
        // ------------------------------

        res.status(201).json(result.rows[0]);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


const login = async (req, res) => {

    const { name, password } = req.body;

    const result = await pool.query(
        "SELECT * FROM users WHERE name=$1",
        [name]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({ message: "User not found" });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // 🔹 Save refresh token in database
    await pool.query(
        "INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES ($1,$2,NOW()+INTERVAL '7 days')",
        [user.id, refreshToken]
    );

    // 🔹 Send refresh token cookie
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    });

    res.json({
        accessToken,
        user: {
            id: user.id,
            name: user.name,
            role: user.role,
            profile_image: user.profile_image
        }
    });

};

const refresh = async (req, res) => {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({ message: "No refresh token" });
    }

    // 🔹 Check token in database
    const result = await pool.query(
        "SELECT * FROM refresh_tokens WHERE token=$1",
        [refreshToken]
    );

    if (result.rows.length === 0) {
        return res.status(401).json({ message: "Invalid refresh token" });
    }

    // 🔹 Verify JWT
    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, async (err, user) => {

        if (err) {
            return res.status(403).json({ message: "Invalid token" });
        }

        // 🔹 Delete old refresh token
        await pool.query(
            "DELETE FROM refresh_tokens WHERE token=$1",
            [refreshToken]
        );

        // 🔹 Create new tokens
        const newAccessToken = generateAccessToken(user);
        const newRefreshToken = generateRefreshToken(user);

        // 🔹 Save new refresh token
        await pool.query(
            "INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES ($1,$2,NOW()+INTERVAL '7 days')",
            [user.id, newRefreshToken]
        );

        // 🔹 Send new cookie
        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.json({ accessToken: newAccessToken });

    });

};


const logout = async (req, res) => {

    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
        await pool.query(
            "DELETE FROM refresh_tokens WHERE token=$1",
            [refreshToken]
        );
    }

    res.clearCookie("refreshToken");

    res.json({ message: "Logged out" });
};

const uploadFile = async (req, res) => {

    try {

        const userId = req.user.id;

        const imagePath = `/uploads/${req.file.filename}`;

        await pool.query(
            "UPDATE users SET profile_image=$1 WHERE id=$2",
            [imagePath, userId]
        );

        res.json({
            message: "Profile image uploaded",
            path: imagePath
        });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

};

const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const result = await pool.query("SELECT id, name, role, profile_image FROM users WHERE id=$1", [userId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "Protected profile", user: result.rows[0] });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    register,
    login,
    refresh,
    logout,
    uploadFile,
    getProfile
};
