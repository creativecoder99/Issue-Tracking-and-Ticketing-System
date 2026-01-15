const Ticket = require('../models/Ticket.model');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all tickets
// @route   GET /api/tickets
// @access  Private
exports.getTickets = async (req, res, next) => {
  try {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit'];
    removeFields.forEach((param) => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc) - though maybe not needed for basic equality
    // queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, (match) => `$${match}`);

    // If user is 'user', only show their tickets
    let findQuery = JSON.parse(queryStr);
    
    if (req.user.role === 'user') {
        findQuery.createdBy = req.user.id;
    }

    // Finding resource
    query = Ticket.find(findQuery).populate('createdBy', 'username email').populate('assignedTo', 'username email');

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Executing query
    const tickets = await query;

    res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single ticket
// @route   GET /api/tickets/:id
// @access  Private
exports.getTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate('createdBy', 'username email').populate('assignedTo', 'username email');

    if (!ticket) {
      return next(
        new ErrorResponse(`Ticket not found with id of ${req.params.id}`, 404)
      );
    }

    // Make sure user is ticket owner or admin/support
    if (
      ticket.createdBy._id.toString() !== req.user.id &&
      req.user.role === 'user'
    ) {
      return next(
        new ErrorResponse(
          `User ${req.user.id} is not authorized to access this ticket`,
          403
        )
      );
    }

    res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Private
exports.createTicket = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.createdBy = req.user.id;

    const ticket = await Ticket.create(req.body);
    const populatedTicket = await Ticket.findById(ticket._id).populate('createdBy', 'username email');

    res.status(201).json({
      success: true,
      data: populatedTicket,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update ticket
// @route   PUT /api/tickets/:id
// @access  Private
exports.updateTicket = async (req, res, next) => {
  try {
    let ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return next(
        new ErrorResponse(`Ticket not found with id of ${req.params.id}`, 404)
      );
    }

    // Make sure user is ticket owner or admin/support
    if (
      ticket.createdBy.toString() !== req.user.id &&
      req.user.role === 'user'
    ) {
        // Users can maybe update their own ticket? Usually yes, to close it or update description.
        // Or maybe strictly admin/support updates status.
        // Let's allow owner to update.
    }
    
    // Better logic:
    // User can update if 'open', but maybe not status to 'closed'? 
    // Simplified: Admin/Support can update anything. User can update their own.
    // Actually, strict role: 
    // - User: Create, Read Own.
    // - Support/Admin: Update Status/Priority, Assign.
    
    // For this MVP, I'll allow update if owner or admin/support.
    if (
        ticket.createdBy.toString() !== req.user.id &&
        req.user.role !== 'admin' && 
        req.user.role !== 'support'
      ) {
        return next(
          new ErrorResponse(
            `User ${req.user.id} is not authorized to update this ticket`,
            403
          )
        );
      }

    ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete ticket
// @route   DELETE /api/tickets/:id
// @access  Private
exports.deleteTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    console.log(`Attempting to delete ticket: ${req.params.id}`);

    if (!ticket) {
      return next(
        new ErrorResponse(`Ticket not found with id of ${req.params.id}`, 404)
      );
    }

    // Make sure user is ticket owner or admin/support
    if (
        ticket.createdBy.toString() !== req.user.id &&
        req.user.role !== 'admin' &&
        req.user.role !== 'support'
    ) {
      return next(
        new ErrorResponse(
          `User ${req.user.id} is not authorized to delete this ticket`,
          403
        )
      );
    }

    // Use findByIdAndDelete to ensure deletion works reliably
    await Ticket.findByIdAndDelete(req.params.id);

    console.log(`Ticket ${req.params.id} deleted by user ${req.user.id}`);

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    next(err);
  }
};
