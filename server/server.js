
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Request origin is not allowed by CORS.'));
  },
}));
app.use(express.json());
const authRoutes = require('./routes/authRoutes');
const requestRoutes = require('./routes/requestRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const postRoutes = require('./routes/postRoutes');
const availabilityRoutes = require('./routes/availabilityRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/availability', availabilityRoutes);

// Health routes for local checks and deployment monitors
app.get('/', (req, res) => {
  res.json({ message: 'UniServe backend is running!' });
});

app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'unavailable',
    database: connected ? 'connected' : 'disconnected',
  });
});

// Start server after validating configuration and connecting to MongoDB
const startServer = async () => {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required. Set it in server/.env or the hosting environment.');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 || /your_secret_here|replace_with|replace_me|change_me/i.test(process.env.JWT_SECRET)) {
    throw new Error('JWT_SECRET must be a private random value of at least 32 characters.');
  }
  if (process.env.NODE_ENV === 'production' && !process.env.CLIENT_URL) {
    throw new Error('CLIENT_URL is required in production. Set it to the deployed frontend origin.');
  }

  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`UniServe server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Server startup failed:', error.message);
  process.exit(1);
});
