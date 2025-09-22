const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();

// Register
// router.post('/register', registerUser);

// Login
router.post('/login', loginUser);

// Example Protected Route
router.get('/profile', authMiddleware, (req, res) => {
  res.json({ message: `User profile for ID: ${req.user}` });
});

module.exports = router;
