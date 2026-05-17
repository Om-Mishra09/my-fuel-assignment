const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// PUBLIC ROUTES - No middleware applied here!
router.post('/register', register);
router.post('/login', login);

module.exports = router;
