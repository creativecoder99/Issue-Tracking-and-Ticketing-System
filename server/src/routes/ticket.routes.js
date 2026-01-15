const express = require('express');
const {
  getTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket,
} = require('../controllers/ticket.controller');

const { protect } = require('../middlewares/auth.middleware');

// Include other resource routers
const commentRouter = require('./comment.routes');

const router = express.Router();

// Re-route into other resource routers
// router.use('/:ticketId/comments', commentRouter); 
// Wait, I haven't created commentRoutes yet. I'll uncomment or add later if I handle comments this way.
// Actually, I'll allow creating comments via /api/comments mostly, or /api/tickets/:id/comments. 
// Standard REST is nicer with nested routes.

router.use('/:ticketId/comments', commentRouter);

router
  .route('/')
  .get(protect, getTickets)
  .post(protect, createTicket);

router
  .route('/:id')
  .get(protect, getTicket)
  .put(protect, updateTicket)
  .delete(protect, deleteTicket);

module.exports = router;
