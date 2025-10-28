const express = require('express');
const authRoutes = require('./auth');
const recipeRoutes = require('./recipes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/recipes', recipeRoutes);

module.exports = router;
