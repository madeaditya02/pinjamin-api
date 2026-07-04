const { spawnSync } = require('child_process');

const migrate = spawnSync(process.execPath, [require.resolve('./db-migrate.js')], { stdio: 'inherit' });
if (migrate.status !== 0) process.exit(migrate.status || 1);

const seed = spawnSync(process.execPath, [require.resolve('./db-seed.js')], { stdio: 'inherit' });
process.exit(seed.status || 0);
