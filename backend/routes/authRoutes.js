const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authController = require('../controllers/authController');

// @route   POST api/auth/register
// @desc    Register user and get token
router.post('/register', authController.registerUser);

// @route   POST api/auth/login
// @desc    Authenticate user and get token
router.post('/login', authController.loginUser);

// @route   GET api/auth/me
// @desc    Get logged in user info (Requires Token)
router.get('/me', auth, authController.getUser);

module.exports = router;
