/**
 * Example: Using watch mode to monitor schema changes
 */

import { initMirrorTypeSync } from 'mirror-type';

async function main() {
  console.log('=== Watch Mode Example ===\n');
  console.log('Starting schema sync in watch mode...');
  console.log('This will monitor your database for changes every 10 seconds');
  console.log('Press Ctrl+C to stop\n');

  const sync = await initMirrorTypeSync({
    mode: 'backend',
    db: {
      url: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/mydb',
      type: 'postgres',
    },
    privateKey: process.env.MIRROR_TYPE_PRIVATE_KEY || 'your-private-key',
    watch: true,
    watchInterval: 10000, // Check every 10 seconds
    outputPath: './generated/schema.d.ts',
  });

  console.log('✓ Watch mode active');
  console.log('Try making changes to your database schema to see them detected!\n');

  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n\nStopping watch mode...');
    sync.stopWatching();
    console.log('✓ Watch mode stopped');
    process.exit(0);
  });
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
