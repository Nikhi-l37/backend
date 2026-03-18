// const exports = module.exports = {};

const express = require('express');
const router = express.Router();    
const usercontroller = require('../controller/usercontroller');
const { body, validationResult } = require('express-validator');
const authMiddleware = require('../middleware/auth');
// const auth = require('../middleware/auth');
const authorizeRole = require('../middleware/role');
const jwt = require('jsonwebtoken');


router.get('/protected', authMiddleware, (req, res) => {
    res.json({
        message: "You accessed protected route 🔐",
        user: req.user
    });
});


router.post('/register', usercontroller.register);
router.post('/login', usercontroller.login);


// router.post('/',

//     body('name').notEmpty().withMessage('Name is required'),
//     body('age').isInt({ min: 1 }).withMessage('Age must be a positive number'),

//     (req, res, next) => {

//         const errors = validationResult(req);

//         if (!errors.isEmpty()) {
//             return res.status(400).json({
//                 errors: errors.array()
//             });
//         }

//         next();
//     },

//     usercontroller.createuser
// );

router.get('/', usercontroller.getuser);

router.put('/:id', body('name').notEmpty().withMessage('Name is required'),
    body('age').isInt({ min: 1 }).withMessage('Age must be a positive number'),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        next();
    }, usercontroller.updateuser);

router.delete('/:id', usercontroller.deleteuser);    


router.delete(
  '/delete-user/:id',
  authMiddleware,
  authorizeRole('admin'),
  usercontroller.deleteuser
);


router.get('/refresh', (req, res) => {
    const refreshToken = req.cookies.refreshToken || req.headers['x-refresh-token'];

    if (!refreshToken) {
        return res.status(401).json({ message: "Refresh token missing" });
    }

    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const newAccessToken = jwt.sign(
            { id: decoded.id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );
        res.json({ token: newAccessToken });
    } catch (err) {
        res.status(403).json({ message: "Invalid refresh token" });
    }
});

module.exports = router;

// sai