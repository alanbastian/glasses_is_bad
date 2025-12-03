// /controllers/user.controller.js
const User = require('../models/user.model');

// POST /api/users
const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const newUser = await User.create({ username, email, password });

    return res.status(201).json({
      message: 'User created successfully',
      user: newUser,
    });
  } catch (error) {
    // Mongoose validation errors (missing required, invalid format, etc.)
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.errors,
      });
    }

    // MongoDB duplicate key error (unique: true) -> code 11000
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Duplicate key error – username or email already exists',
        keyValue: error.keyValue,
      });
    }

    console.error('Error in createUser:', error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/users/:id
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.status(200).json({
      user,
    });
  } catch (error) {
    console.error('Error in getUserById:', error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

module.exports = {
  createUser,
  getUserById,
};
