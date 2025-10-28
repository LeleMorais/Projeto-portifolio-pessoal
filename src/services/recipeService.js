const db = require('../models/db');
const { v4: uuidv4 } = require('uuid');

exports.search = ({ name, ingredient, category, maxTime }) => {
  let results = (db.recipes || []).slice();
  if (name) results = results.filter(r => (r.name || '').toLowerCase().includes(name.toLowerCase()));
  if (ingredient) results = results.filter(r => (r.ingredients || []).some(i => (i.name || '').toLowerCase().includes(ingredient.toLowerCase())));
  if (category) results = results.filter(r => r.category && r.category.toLowerCase() === category.toLowerCase());
  if (maxTime) results = results.filter(r => r.time && r.time <= Number(maxTime));
  return results;
};

exports.getById = (id) => (db.recipes || []).find(r => r.id === id);

exports.create = (data) => {
  if (!data.name) throw new Error('Recipe name required');
  const recipe = {
    id: uuidv4(),
    name: data.name,
    description: data.description || '',
    category: data.category || '',
    time: data.time || 0,
    servings: data.servings || 1,
    authorId: data.authorId || null,
    ingredients: data.ingredients || [],
    steps: data.steps || [],
    comments: [],
    ratings: []
  };
  db.recipes = db.recipes || [];
  db.recipes.push(recipe);
  return recipe;
};

exports.update = (id, data, userId) => {
  const recipe = exports.getById(id);
  if (!recipe) throw new Error('Not found');
  if (recipe.authorId && recipe.authorId !== userId) throw new Error('Only author can update');
  Object.assign(recipe, data);
  return recipe;
};

exports.remove = (id, userId) => {
  const idx = (db.recipes || []).findIndex(r => r.id === id);
  if (idx === -1) throw new Error('Not found');
  const recipe = db.recipes[idx];
  if (recipe.authorId && recipe.authorId !== userId) throw new Error('Only author can delete');
  db.recipes.splice(idx, 1);
};

exports.addIngredient = (id, ingredient) => {
  const recipe = exports.getById(id);
  if (!recipe) throw new Error('Recipe not found');
  if (!ingredient || !ingredient.name) throw new Error('Ingredient name required');
  const ing = { id: uuidv4(), name: ingredient.name, quantity: ingredient.quantity || '', nutrition: ingredient.nutrition || {} };
  recipe.ingredients.push(ing);
  return ing;
};

exports.shoppingList = (id) => {
  const recipe = exports.getById(id);
  if (!recipe) throw new Error('Recipe not found');
  const map = {};
  (recipe.ingredients || []).forEach(i => {
    const key = (i.name || '').toLowerCase();
    if (!map[key]) map[key] = { name: i.name, quantities: [] };
    if (i.quantity) map[key].quantities.push(i.quantity);
  });
  return Object.values(map);
};

exports.nutrition = (id) => {
  const recipe = exports.getById(id);
  if (!recipe) throw new Error('Recipe not found');
  const totals = {};
  (recipe.ingredients || []).forEach(i => {
    const n = i.nutrition || {};
    Object.keys(n).forEach(k => {
      const v = Number(n[k]);
      if (!isNaN(v)) totals[k] = (totals[k] || 0) + v;
    });
  });
  return totals;
};

exports.addComment = (id, userId, { text }) => {
  const recipe = exports.getById(id);
  if (!recipe) throw new Error('Recipe not found');
  if (!text) throw new Error('Comment text required');
  const c = { id: uuidv4(), userId, text, createdAt: new Date().toISOString() };
  recipe.comments.push(c);
  return c;
};

exports.addRating = (id, userId, { rating }) => {
  const recipe = exports.getById(id);
  if (!recipe) throw new Error('Recipe not found');
  const r = Number(rating);
  if (!r || r < 1 || r > 5) throw new Error('Rating must be 1-5');
  const item = { id: uuidv4(), userId, rating: r, createdAt: new Date().toISOString() };
  recipe.ratings.push(item);
  return item;
};
