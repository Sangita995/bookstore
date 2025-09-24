const express = require('express');
const { register, login } = require('../controllers/authController');
const { validateUser, validateLogin, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// POST /api/auth/register - Register new user
router.post('/register', validateUser, handleValidationErrors, register);

// POST /api/auth/login - Login user
router.post('/login', validateLogin, handleValidationErrors, login);

module.exports = router;