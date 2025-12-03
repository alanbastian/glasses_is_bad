// index.js
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/user.routes');

const app = express();

// --- Manual CORS middleware (no extra package needed) ---
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); // allow all origins
  res.header(
    'Access-Control-Allow-Methods',
    'GET,POST,PUT,DELETE,OPTIONS'
  );
  res.header('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    // Preflight request
    return res.sendStatus(204);
  }

  next();
});

// Parse JSON bodies
app.use(express.json());

// Mount user routes under /api
app.use('/api', userRoutes);

// --- MongoDB Atlas connection string ---
// KEEP YOUR WORKING PASSWORD HERE
const MONGODB_URI =
  'mongodb+srv://alanbastian111_db_user:alan6238@cluster0.redmrnh.mongodb.net/?appName=Cluster0';

// Connect to MongoDB and start server
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas');

    const PORT = 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error connecting to MongoDB Atlas:', err.message);
  });
