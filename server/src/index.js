/**
 * Vedic Numerology API Server
 */

const express = require('express');
const path = require('path');
const cors = require('cors');
const calculatorRoutes = require('./routes/calculator');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', calculatorRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve React app in production (Cloud Run, etc.)
const staticDir = path.join(__dirname, '../public');
const fs = require('fs');
if (fs.existsSync(staticDir)) {
  app.use(express.static(staticDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(staticDir, 'index.html'));
  });
}

async function start() {
  try {
    const { initDb } = require('./db');
    await initDb();
  } catch (err) {
    console.warn('Database not available:', err.message);
  }
  app.listen(PORT, () => {
    console.log(`Vedic Numerology API running on http://localhost:${PORT}`);
  });
}

start();
