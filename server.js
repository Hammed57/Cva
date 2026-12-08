const express = require('express');
const fs = require('fs');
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
const publicAssetsDir = path.join(__dirname, 'public', 'assets');
if (fs.existsSync(publicAssetsDir)) {
  app.use('/assets', express.static(publicAssetsDir));
}

// Serve static React build when present (local / AI Studio unified runtime)
const buildDir = path.join(__dirname, 'client', 'build');
if (fs.existsSync(buildDir)) {
  app.use(express.static(buildDir));
}

// SPA fallback when client build exists; JSON 404 in API-only Vercel service
app.use((req, res) => {
  const indexPath = path.join(buildDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.status(404).json({ error: 'Not found' });
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;
