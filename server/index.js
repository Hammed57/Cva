// server/index.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');
const cron = require('node-cron');

const app = express();
const PORT = process.env.PORT || 3000;
const newsRoutes = require('./routes/news');
const contactRoute = require('./routes/contact');

// Middleware
app.use(cors());
app.use(express.json());
try {
  const adminAuthRoutes = require('./routes/adminAuth');
  app.use('/api/admin', adminAuthRoutes);
} catch {
  // Optional admin auth route not present
}
app.use('/api/contact', contactRoute);
app.use('/api/news', newsRoutes);

// Connect to MongoDB (fail fast if offline)
mongoose.set('bufferCommands', false);
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/mock')
  .catch((err) => console.warn('MongoDB not connected — some features may not work:', err.message));

// Basic route
app.get('/', (req, res) => {
  res.send('Welcome to the CVA server!');
});

// Database offline error fallback
app.use((err, req, res, next) => {
  if (err.name === 'MongooseError' || err.name === 'MongoNetworkError' || (err.message && err.message.includes('buffering timed out'))) {
    console.warn('[AI Studio] Database offline — returning mock empty response');
    if (req.method === 'GET') {
      return res.json(req.path.endsWith('s') || req.path.endsWith('s/') ? [] : {});
    }
    return res.status(503).json({ error: 'Service temporarily unavailable (database offline)' });
  }
  next(err);
});

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });

  cron.schedule('0 */6 * * *', async () => {
    try {
      const baseUrl = process.env.SERVER_URL || `http://localhost:${PORT}`;
      await axios.get(new URL('/api/news/fetch-news', baseUrl).toString());
      console.log('News fetched at', new Date());
    } catch (err) {
      console.warn('Cron news fetch skipped:', err.message);
    }
  });
}

module.exports = app;