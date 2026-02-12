const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// @route   GET /api/users
// @desc    Get all users (public profiles)
// @access  Public
router.get('/', userController.getUsers);

// @route   GET /api/users/:id
// @desc    Get user by ID (public profile)
// @access  Public
router.get('/:id', userController.getUser);

// @route   GET /api/users/:id/books
// @desc    Get books added by a specific user
// @access  Public
router.get('/:id/books', userController.getUserBooks);

// @route   GET /api/users/:id/reviews
// @desc    Get reviews written by a specific user
// @access  Public
router.get('/:id/reviews', userController.getUserReviews);

module.exports = router;
