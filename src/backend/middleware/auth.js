const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify JWT token
exports.protect = async (req, res, next) => {
  let token;

  // Check for token in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route. Please login.'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user from token
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User not found. Please login again.'
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route. Invalid token.'
    });
  }
};

// Check if user owns the resource
exports.authorize = (model) => {
  return async (req, res, next) => {
    const Model = require(`../models/${model}`);
    const resource = await Model.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: `${model} not found`
      });
    }

    // Check if user owns the resource
    const userId = req.user._id.toString();
    const ownerId = model === 'Book' ? resource.addedBy.toString() : resource.user.toString();

    if (userId !== ownerId) {
      return res.status(403).json({
        success: false,
        message: `Not authorized to modify this ${model.toLowerCase()}`
      });
    }

    req.resource = resource;
    next();
  };
};
