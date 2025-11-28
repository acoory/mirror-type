/**
 * Example: Manual schema sync operations
 */

import { MirrorTypeSync } from 'mirror-type';

async function main() {
  const sync = new MirrorTypeSync({
    mode: 'backend',
    db: {
      url: 'postgresql://postgres:password@localhost:5432/mydb',
      type: 'postgres',
    },
    privateKey: 'your-private-key',
    outputPath: './generated/schema.d.ts',
  });

  console.log('=== Manual Schema Sync Example ===\n');

  // 1. Initial sync
  console.log('1. Performing initial sync...');
  await sync.push();
  console.log('✓ Initial sync complete\n');

  // 2. Check for differences
  console.log('2. Checking for schema differences...');
  await sync.diff();
  console.log('');

  // 3. Simulate waiting for database changes
  console.log('3. Waiting for potential schema changes...');
  console.log('(In a real scenario, you would modify your database here)');
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 4. Check diff again
  console.log('\n4. Checking for differences again...');
  await sync.diff();

  // 5. Push updated schema
  console.log('\n5. Pushing updated schema...');
  await sync.push();
  console.log('✓ Schema pushed\n');

  console.log('=== Example Complete ===');
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
