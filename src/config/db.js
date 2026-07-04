const { Pool } = require('pg');
const { databaseUrl } = require('./env');

const pool = new Pool({
  connectionString: databaseUrl,
  ssl: databaseUrl.includes('sslmode=require')
    ? { rejectUnauthorized: false }
    : undefined,
});

module.exports = {
  pool,
  query: (text, params) => pool.query(text, params),
};
