const { validationResult } = require('express-validator');
const Review = require('../models/Review');
const Book = require('../models/Book');

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Public
exports.getReviews = async (req, res) => {
  try {
    const { bookId, userId, page = 1, limit = 10 } = req.query;

    // Build query
    const query = {};
    if (bookId) query.book = bookId;
    if (userId) query.user = userId;

    const reviews = await Review.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'name avatar')
      .populate('book', 'title author coverUrl');

    const count = await Review.countDocuments(query);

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
      message: 'Error fetching reviews',
      error: error.message
    });
  }
};

// @desc    Get single review
// @route   GET /api/reviews/:id
// @access  Public
exports.getReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('user', 'name avatar')
      .populate('book', 'title author coverUrl');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    res.status(200).json({
      success: true,
      review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching review',
      error: error.message
    });
  }
};

// @desc    Create new review
// @route   POST /api/reviews
// @access  Private
exports.createReview = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    // Check if book exists
    const book = await Book.findById(req.body.bookId);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Check if user already reviewed this book
    const existingReview = await Review.findOne({
      book: req.body.bookId,
      user: req.user.id
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this book. You can update your existing review.'
      });
    }

    // Create review
    const review = await Review.create({
      book: req.body.bookId,
      user: req.user.id,
      rating: req.body.rating,
      comment: req.body.comment
    });

    // Add review to book's reviews array
    book.reviews.push(review._id);
    await book.save();

    const populatedReview = await Review.findById(review._id)
      .populate('user', 'name avatar')
      .populate('book', 'title author coverUrl');

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      review: populatedReview
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating review',
      error: error.message
    });
  }
};

// @desc    Update review
// @route   PUT /api/reviews/:id
// @access  Private (owner only)
exports.updateReview = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      {
        rating: req.body.rating,
        comment: req.body.comment
      },
      {
        new: true,
        runValidators: true
      }
    )
      .populate('user', 'name avatar')
      .populate('book', 'title author coverUrl');

    res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating review',
      error: error.message
    });
  }
};

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private (owner only)
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    // Remove review from book's reviews array
    await Book.findByIdAndUpdate(review.book, {
      $pull: { reviews: review._id }
    });

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting review',
      error: error.message
    });
  }
};

// @desc    Toggle like on review
// @route   POST /api/reviews/:id/like
// @access  Private
exports.toggleLike = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    const userIdIndex = review.likes.indexOf(req.user.id);

    if (userIdIndex === -1) {
      // User hasn't liked the review yet, add like
      review.likes.push(req.user.id);
      review.likesCount += 1;
    } else {
      // User already liked the review, remove like
      review.likes.splice(userIdIndex, 1);
      review.likesCount -= 1;
    }

    await review.save();

    res.status(200).json({
      success: true,
      message: userIdIndex === -1 ? 'Review liked' : 'Review unliked',
      likesCount: review.likesCount,
      isLiked: userIdIndex === -1
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling like',
      error: error.message
    });
  }
};
