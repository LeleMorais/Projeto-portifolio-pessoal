const recipeService = require('../services/recipeService');

exports.searchRecipes = (req, res) => {
  const { name, ingredient, category, maxTime } = req.query;
  const results = recipeService.search({ name, ingredient, category, maxTime });
  res.json(results);
};

exports.getRecipeById = (req, res) => {
  const recipe = recipeService.getById(req.params.id);
  if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
  res.json(recipe);
};

exports.createRecipe = (req, res) => {
  const userId = req.user.id;
  try {
    const created = recipeService.create({ ...req.body, authorId: userId });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateRecipe = (req, res) => {
  const userId = req.user.id;
  try {
    const updated = recipeService.update(req.params.id, req.body, userId);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteRecipe = (req, res) => {
  const userId = req.user.id;
  try {
    recipeService.remove(req.params.id, userId);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addIngredient = (req, res) => {
  try {
    const ingredient = recipeService.addIngredient(req.params.id, req.body);
    res.status(201).json(ingredient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.shoppingList = (req, res) => {
  try {
    const list = recipeService.shoppingList(req.params.id);
    res.json(list);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.nutritionInfo = (req, res) => {
  try {
    const info = recipeService.nutrition(req.params.id);
    res.json(info);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addComment = (req, res) => {
  try {
    const comment = recipeService.addComment(req.params.id, req.user.id, req.body);
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addRating = (req, res) => {
  try {
    const rating = recipeService.addRating(req.params.id, req.user.id, req.body);
    res.status(201).json(rating);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
