-- Vedic Numerology PostgreSQL schema
-- Run: psql -U postgres -f scripts/init-db.sql

CREATE DATABASE vedic_numerology;

\c vedic_numerology;

CREATE TABLE IF NOT EXISTS reports (
  id SERIAL PRIMARY KEY,
  date_of_birth VARCHAR(10) NOT NULL,
  as_of_date VARCHAR(10),
  birth_number INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
