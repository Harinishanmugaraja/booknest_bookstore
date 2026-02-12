const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const reviewController = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

// Validation rules
const reviewValidation = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().isLength({ min: 10, max: 2000 }).withMessage('Review comment must be between 10 and 2000 characters')
];

// @route   GET /api/reviews
// @desc    Get all reviews (optionally filtered by bookId or userId)
// @access  Public
router.get('/', reviewController.getReviews);

// @route   GET /api/reviews/:id
// @desc    Get single review by ID
// @access  Public
router.get('/:id', reviewController.getReview);

// @route   POST /api/reviews
// @desc    Create a new review
// @access  Private
router.post('/', protect, reviewValidation, reviewController.createReview);

// @route   PUT /api/reviews/:id
// @desc    Update a review
// @access  Private (owner only)
router.put('/:id', protect, authorize('Review'), reviewValidation, reviewController.updateReview);

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private (owner only)
router.delete('/:id', protect, authorize('Review'), reviewController.deleteReview);

// @route   POST /api/reviews/:id/like
// @desc    Like/unlike a review
// @access  Private
router.post('/:id/like', protect, reviewController.toggleLike);

module.exports = router;
