const { query, pool } = require('../src/config/db');
const fs = require('fs');
const path = require('path');

const dropAll = async () => {
  const result = await query(`
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'public'
  `);

  for (const row of result.rows) {
    await query(`DROP TABLE IF EXISTS "${row.tablename}" CASCADE;`);
  }
};

const run = async () => {
  await dropAll();
  const migrationsDir = path.join(process.cwd(), 'migrations');
  const migrationFiles = fs.readdirSync(migrationsDir).filter((file) => file.endsWith('.sql')).sort();
  for (const file of migrationFiles) {
    await query(fs.readFileSync(path.join(migrationsDir, file), 'utf8'));
  }

  const seedsDir = path.join(process.cwd(), 'seeds');
  const seedFiles = fs.readdirSync(seedsDir).filter((file) => file.endsWith('.sql')).sort();
  for (const file of seedFiles) {
    await query(fs.readFileSync(path.join(seedsDir, file), 'utf8'));
  }

  await pool.end();
};

run().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
