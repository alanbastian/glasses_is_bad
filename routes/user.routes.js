// /routes/user.routes.js
const express = require('express');
const router = express.Router();

const { createUser, getUserById } = require('../controllers/user.controller');

// POST /api/users
router.post('/users', createUser);

// GET /api/users/:id
router.get('/users/:id', getUserById);

module.exports = router;
