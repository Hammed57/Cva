const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes wrapping the Vercel serverless handlers
app.all('/api/contact', async (req, res, next) => {
  try {
    const { default: handler } = await import('./api/contact.js');
    return handler(req, res);
  } catch (err) {
    return next(err);
  }
});

app.all('/api/news/blog', async (req, res, next) => {
  try {
    const { default: handler } = await import('./api/news/blog.js');
    return handler(req, res);
  } catch (err) {
    return next(err);
  }
});

// Serve uploaded workspace public assets (e.g., /assets/aistudio/...)
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets')));

// Serve static React build after API routes
const buildDir = path.join(__dirname, 'client', 'build');
app.use(express.static(buildDir));

// SPA fallback for client-side routing
app.use((req, res) => {
  res.sendFile(path.join(buildDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
