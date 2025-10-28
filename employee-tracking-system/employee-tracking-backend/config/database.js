/*
 * Database configuration module.
 *
 * This module exports a configured pg Pool instance. It pulls
 * connection parameters from environment variables defined in
 * `.env`. The PostGIS extension must be enabled on the target
 * database in order to use spatial features.
 */

const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'employee_tracking',
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};