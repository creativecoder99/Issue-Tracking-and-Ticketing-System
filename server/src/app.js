const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/error.middleware');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const auth = require('./routes/auth.routes');
const tickets = require('./routes/ticket.routes');
const users = require('./routes/user.routes');
const comments = require('./routes/comment.routes'); // Although used inside tickets, usually good to have mounted

const app = express();

// Body parser
app.use(express.json());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Set security headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Issue Tracker API' });
});

// Mount routers
app.use('/api/auth', auth);
app.use('/api/tickets', tickets);
app.use('/api/users', users);
app.use('/api/comments', comments); // Direct access for testing maybe, but protected

app.use(errorHandler);

module.exports = app;
