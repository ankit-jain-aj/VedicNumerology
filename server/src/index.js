/**
 * Vedic Numerology API Server
 */

const express = require('express');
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
