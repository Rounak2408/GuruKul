import { connectDatabase } from '../config/database.js';
import { ensureSeedData } from './seed.js';

async function run() {
  await connectDatabase();
  await ensureSeedData();
  console.info('[Seed CLI] Completed successfully.');
  process.exit(0);
}

run().catch((err) => {
  console.error('[Seed CLI] Error:', err);
  process.exit(1);
});
