require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');

const authRouter = require('./routes/authRoutes');
const aiRouter = require('./routes/aiRoutes');

const app = express();

// 1) Global Middlewares
// CORS setup with credentials to allow authorization cookie transfers
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, curl, or same-origin static UI)
    if (!origin) return callback(null, true);
    return callback(null, true); // reflects request origin back
  },
  credentials: true
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 2) Serve Static Frontend Assets from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// 3) API Route Mounts
app.use('/api/auth', authRouter);
app.use('/api/ai', aiRouter);

// 4) HTML Frontend Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Fallback: send index.html for all other routes to support single-page-like feel
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 5) Centralized Global Error Handling Middleware
app.use((err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let status = err.status || 'error';
  let message = err.message || 'Something went wrong on the server.';

  // Catch JWT verification errors and convert to clean unauthorized responses
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    status = 'fail';
    message = 'Access token has expired. Please refresh session.';
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    status = 'fail';
    message = 'Invalid token signature. Please log in again.';
  }

  // Console log error for development debugging
  console.error(`[Error Handler] ${err.name || 'Error'}: ${err.message}`);

  res.status(statusCode).json({
    status,
    message
  });
});

// 6) Server Listener
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(` AI-Genius Backend Subsystem running...`);
  console.log(` PORT: ${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(` URL: http://localhost:${PORT}`);
  console.log(`========================================`);
});
