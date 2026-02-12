const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const bookController = require('../controllers/bookController');
const { protect, authorize } = require('../middleware/auth');

// Validation rules
const bookValidation = [
  body('title').trim().isLength({ min: 1, max: 200 }).withMessage('Title is required and must not exceed 200 characters'),
  body('author').trim().isLength({ min: 1, max: 100 }).withMessage('Author is required and must not exceed 100 characters'),
  body('description').trim().isLength({ min: 10, max: 2000 }).withMessage('Description must be between 10 and 2000 characters'),
  body('genre').notEmpty().withMessage('Genre is required'),
  body('year').isInt({ min: 1000, max: new Date().getFullYear() + 1 }).withMessage('Please provide a valid year')
];

// @route   GET /api/books
// @desc    Get all books with filtering, sorting, and pagination
// @access  Public
router.get('/', bookController.getBooks);

// @route   GET /api/books/:id
// @desc    Get single book by ID
// @access  Public
router.get('/:id', bookController.getBook);

// @route   POST /api/books
// @desc    Create a new book
// @access  Private
router.post('/', protect, bookValidation, bookController.createBook);

// @route   PUT /api/books/:id
// @desc    Update a book
// @access  Private (owner only)
router.put('/:id', protect, authorize('Book'), bookValidation, bookController.updateBook);

// @route   DELETE /api/books/:id
// @desc    Delete a book
// @access  Private (owner only)
router.delete('/:id', protect, authorize('Book'), bookController.deleteBook);

// @route   GET /api/books/search/:query
// @desc    Search books by title, author, or description
// @access  Public
router.get('/search/:query', bookController.searchBooks);

module.exports = router;
