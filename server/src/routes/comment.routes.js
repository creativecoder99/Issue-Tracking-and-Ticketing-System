const express = require('express');
const {
  getComments,
  addComment,
} = require('../controllers/comment.controller');

const { protect } = require('../middlewares/auth.middleware');

const router = express.Router({ mergeParams: true });

router
  .route('/')
  .get(protect, getComments)
  .post(protect, addComment);

module.exports = router;
