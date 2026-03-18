const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');


const register = async (req, res) => {
    const { name, age, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            'INSERT INTO users (name, age, password) VALUES ($1, $2, $3) RETURNING *',
            [name, age, hashedPassword]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


const login = async (req, res) => {
    const { name, password } = req.body;

    try {
        const result = await pool.query(
            'SELECT * FROM users WHERE name=$1',
            [name]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        const user = result.rows[0];

        if (!password) {
    return res.status(400).json({ message: "Password is required" });
}

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        res.cookie('refreshToken', refreshToken, { httpOnly: true });
        res.json({ token, refreshToken });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};




const getuser = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM users where role=$1', ['user']);
        res.status(200).json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateuser = async (req, res) => {
    const id = req.params.id;
    const { name, age } = req.body;

    try {
        const result = await pool.query(
            'UPDATE users SET name=$1, age=$2 WHERE id=$3 RETURNING *',
            [name, age, id]
        );

        res.status(200).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


const deleteuser = async (req, res) => {
    const id = req.params.id;

    try {
        await pool.query('DELETE FROM users WHERE id=$1', [id]);
        res.status(200).json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};



module.exports = {
    
    getuser,    
    updateuser,
    deleteuser,
    register,
    login
};  