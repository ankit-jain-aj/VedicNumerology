/**
 * PostgreSQL database connection
 * Optional - used for storing report history / future extensions
 */

const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://localhost:5432/vedic_numerology',
  max: 5,
});

async function query(text, params) {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } finally {
    client.release();
  }
}

async function initDb() {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS reports (
        id SERIAL PRIMARY KEY,
        date_of_birth VARCHAR(10) NOT NULL,
        as_of_date VARCHAR(10),
        birth_number INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  } catch (err) {
    console.warn('DB init skipped (PostgreSQL may not be running):', err.message);
  }
}

module.exports = { pool, query, initDb };
