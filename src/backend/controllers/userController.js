const User = require('../models/User');
const Book = require('../models/Book');
const Review = require('../models/Review');

// @desc    Get all users
// @route   GET /api/users
// @access  Public
exports.getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const users = await User.find()
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await User.countDocuments();

    res.status(200).json({
      success: true,
      count: users.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    });
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Public
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('booksAdded', 'title author coverUrl averageRating')
      .populate('reviewsWritten', 'book rating comment createdAt');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error.message
    });
  }
};

// @desc    Get books added by user
// @route   GET /api/users/:id/books
// @access  Public
exports.getUserBooks = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;

    const books = await Book.find({ addedBy: req.params.id })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('addedBy', 'name email avatar');

    const count = await Book.countDocuments({ addedBy: req.params.id });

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
      message: 'Error fetching user books',
      error: error.message
    });
  }
};

// @desc    Get reviews written by user
// @route   GET /api/users/:id/reviews
// @access  Public
exports.getUserReviews = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const reviews = await Review.find({ user: req.params.id })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'name avatar')
      .populate('book', 'title author coverUrl');

    const count = await Review.countDocuments({ user: req.params.id });

    res.status(200).json({
      success: true,
      count: reviews.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user reviews',
      error: error.message
    });
  }
};
