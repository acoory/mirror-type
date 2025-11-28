/**
 * Example: Generate types from database and sync to platform
 */

import { initMirrorTypeSync } from 'mirror-type';

async function setupMirrorType() {
  // Only run in development mode
  if (process.env.NODE_ENV !== 'development') {
    console.log('Mirror Type: Skipping in production');
    return;
  }

  const sync = await initMirrorTypeSync({
    mode: 'backend',
    db: {
      url: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/mydb',
      type: 'postgres',
    },
    privateKey: process.env.MIRROR_TYPE_PRIVATE_KEY || 'your-private-key',
    outputPath: './generated/schema.d.ts',
    watch: true, // Watch for schema changes
    watchInterval: 60000, // Check every minute
  });

  console.log('✓ Schema sync initialized');
}

// In your main app file (e.g., src/index.ts or src/main.ts)
if (process.env.NODE_ENV === 'development') {
  setupMirrorType().catch(console.error);
}

// Your app code continues...
export default setupMirrorType;
