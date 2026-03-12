const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { register, login, getCurrentUser } = require('../controllers/authController');

// Register
router.post('/register', register);

// Login
router.post('/login', login);

// Get current user
router.get('/me', auth, getCurrentUser);

module.exports = router;
