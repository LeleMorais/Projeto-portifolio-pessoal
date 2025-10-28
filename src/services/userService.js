const db = require('../models/db');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

exports.createUser = ({ name, email, password }) => {
  if (db.users.find(u => u.email === email)) throw new Error('Email already registered');
  const hashed = bcrypt.hashSync(password, 8);
  const user = { id: uuidv4(), name: name || '', email, password: hashed };
  db.users.push(user);
  return { id: user.id, name: user.name, email: user.email };
};

exports.authenticate = (email, password) => {
  const user = db.users.find(u => u.email === email);
  if (!user) return null;
  const ok = bcrypt.compareSync(password, user.password);
  if (!ok) return null;
  return { id: user.id, email: user.email, name: user.name };
};

exports.getById = (id) => db.users.find(u => u.id === id);

exports.getRecipesByUser = (userId) => db.recipes.filter(r => r.authorId === userId);
