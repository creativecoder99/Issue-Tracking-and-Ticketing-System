const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User.model');
const Ticket = require('../models/Ticket.model');
const Comment = require('../models/Comment.model');
const connectDB = require('../config/db');

// Load env vars
dotenv.config({ path: './.env' }); // Adjust path if running from root

// Connect to DB
connectDB();

const importData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Ticket.deleteMany();
    await Comment.deleteMany();

    console.log('Data Destroyed...');

    // Create Users
    const users = await User.create([
      {
        username: 'admin',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
      },
      {
        username: 'support_agent',
        email: 'support@example.com',
        password: 'password123',
        role: 'support',
      },
      {
        username: 'user1',
        email: 'user1@example.com',
        password: 'password123',
        role: 'user',
      },
      {
        username: 'user2',
        email: 'user2@example.com',
        password: 'password123',
        role: 'user',
      },
    ]);

    const [admin, support, user1, user2] = users;

    console.log('Users Imported...');

    // Create Tickets
    const tickets = await Ticket.create([
      {
        title: 'Login page crashing',
        description: 'When I click login, the page turns white.',
        priority: 'high',
        status: 'open',
        createdBy: user1._id,
      },
      {
        title: 'Feature request: Dark mode',
        description: 'Please add dark mode.',
        priority: 'low',
        status: 'in_progress',
        createdBy: user2._id,
        assignedTo: support._id,
      },
      {
        title: 'Password reset not working',
        description: 'I cannot reset my password via email.',
        priority: 'medium',
        status: 'closed',
        createdBy: user1._id,
        assignedTo: admin._id,
      },
      {
        title: 'Typo on home page',
        description: 'The word "Welcome" is spelled wrong.',
        priority: 'low',
        status: 'open',
        createdBy: user2._id,
      },
    ]);

    console.log('Tickets Imported...');

    // Create Comments
    await Comment.create([
      {
        content: 'I am looking into this.',
        ticket: tickets[0]._id,
        author: support._id,
      },
      {
        content: 'It works for me. Browser version?',
        ticket: tickets[0]._id,
        author: admin._id,
      },
      {
        content: 'Implemented in v2.0',
        ticket: tickets[1]._id,
        author: support._id,
      },
    ]);

    console.log('Comments Imported...');
    
    console.log('Data Imported Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  // deleteData();
} else {
  importData();
}
