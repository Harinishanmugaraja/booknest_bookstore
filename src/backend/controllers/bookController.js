const { validationResult } = require('express-validator');
const Book = require('../models/Book');
const Review = require('../models/Review');

// @desc    Get all books with filtering, sorting, and pagination
// @route   GET /api/books
// @access  Public
exports.getBooks = async (req, res) => {
  try {
    const { genre, year, sortBy, page = 1, limit = 12 } = req.query;

    // Build query
    const query = {};
    if (genre && genre !== 'all') query.genre = genre;
    if (year) query.year = parseInt(year);

    // Build sort
    let sort = {};
    if (sortBy === 'title') sort.title = 1;
    else if (sortBy === 'author') sort.author = 1;
    else if (sortBy === 'year') sort.year = -1;
    else if (sortBy === 'rating') sort.averageRating = -1;
    else sort.createdAt = -1;

    // Execute query with pagination
    const books = await Book.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('addedBy', 'name email avatar');

    const count = await Book.countDocuments(query);

    res.status(200).json({
      success: true,
      count: books.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching books',
      error: error.message
    });
  }
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('addedBy', 'name email avatar')
      .populate({
        path: 'reviews',
        populate: { path: 'user', select: 'name avatar' }
      });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    res.status(200).json({
      success: true,
      book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching book',
      error: error.message
    });
  }
};

// @desc    Create new book
// @route   POST /api/books
// @access  Private
exports.createBook = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    // Add user to req.body
    req.body.addedBy = req.user.id;

    const book = await Book.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating book',
      error: error.message
    });
  }
};

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private (owner only)
exports.updateBook = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating book',
      error: error.message
    });
  }
};

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private (owner only)
exports.deleteBook = async (req, res) => {
  try {
    // Delete all reviews associated with this book
    await Review.deleteMany({ book: req.params.id });

    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting book',
      error: error.message
    });
  }
};

// @desc    Search books
// @route   GET /api/books/search/:query
// @access  Public
exports.searchBooks = async (req, res) => {
  try {
    const { query } = req.params;
    const { page = 1, limit = 12 } = req.query;

    const books = await Book.find({
      $text: { $search: query }
    })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('addedBy', 'name email avatar');

    const count = await Book.countDocuments({
      $text: { $search: query }
    });

    res.status(200).json({
      success: true,
      count: books.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching books',
      error: error.message
    });
  }
};
