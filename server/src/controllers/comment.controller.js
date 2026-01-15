const Comment = require('../models/Comment.model');
const Ticket = require('../models/Ticket.model');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get comments for a ticket
// @route   GET /api/comments
// @route   GET /api/tickets/:ticketId/comments
// @access  Private
exports.getComments = async (req, res, next) => {
  try {
    let query;

    if (req.params.ticketId) {
      query = Comment.find({ ticket: req.params.ticketId }).populate('author', 'username');
    } else {
      // If hitting /api/comments directly, maybe return all comments? restricted to admin?
      query = Comment.find().populate('author', 'username');
    }

    const comments = await query;

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add comment
// @route   POST /api/tickets/:ticketId/comments
// @access  Private
exports.addComment = async (req, res, next) => {
  try {
    req.body.ticket = req.params.ticketId;
    req.body.author = req.user.id;

    const ticket = await Ticket.findById(req.params.ticketId);

    if (!ticket) {
      return next(
        new ErrorResponse(`No ticket with the id of ${req.params.ticketId}`, 404)
      );
    }
    
    // Check if user is authorized to comment? (Open/Closed logic?)
    // For now allow any authorized user who can view the ticket to comment.

    const comment = await Comment.create(req.body);

    const populatedComment = await comment.populate('author', 'username');

    res.status(201).json({
      success: true,
      data: populatedComment,
    });
  } catch (err) {
    next(err);
  }
};
