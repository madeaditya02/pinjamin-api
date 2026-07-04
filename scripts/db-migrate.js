const fs = require('fs');
const path = require('path');
const { query, pool } = require('../src/config/db');

const run = async () => {
  const dir = path.join(process.cwd(), 'migrations');
  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.sql')).sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(dir, file), 'utf8');
    await query(sql);
    console.log(`migrated: ${file}`);
  }

  await pool.end();
};

run().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
