const express = require('express');
const controller = require('../controllers/recipeController');
const auth = require('../services/authService');

const router = express.Router();

// Public: search and list
router.get('/', controller.searchRecipes);
router.get('/:id', controller.getRecipeById);

// Protected operations
router.post('/', auth.authenticate, controller.createRecipe);
router.put('/:id', auth.authenticate, controller.updateRecipe);
router.delete('/:id', auth.authenticate, controller.deleteRecipe);

// Ingredients
router.post('/:id/ingredients', auth.authenticate, controller.addIngredient);

// Shopping list: returns aggregated ingredient names and quantities
router.get('/:id/shopping-list', auth.authenticate, controller.shoppingList);

// Nutrition info (simple aggregate)
router.get('/:id/nutrition', controller.nutritionInfo);

// Comments and ratings
router.post('/:id/comments', auth.authenticate, controller.addComment);
router.post('/:id/ratings', auth.authenticate, controller.addRating);

module.exports = router;
