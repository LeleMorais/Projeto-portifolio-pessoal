const express = require('express');
const controller = require('../controllers/authController');
const auth = require('../services/authService');

const router = express.Router();

router.post('/register', controller.register);
router.post('/login', controller.login);

// Protected: list recipes created by authenticated user
router.get('/me/recipes', auth.authenticate, controller.listMyRecipes);

module.exports = router;
