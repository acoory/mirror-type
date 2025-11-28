/**
 * Example: Using mirror-type with Express
 */

import express from 'express';
import { initMirrorTypeSync } from 'mirror-type';

const app = express();

app.use(express.json());

async function startServer() {
  // Initialize schema sync with watch mode (MySQL example)
  const sync = await initMirrorTypeSync({
    mode: 'backend',
    db: {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'mydb',
      type: 'mysql',
    },
    privateKey: process.env.MIRROR_TYPE_PRIVATE_KEY || 'your-private-key',
    watch: true,
    watchInterval: 30000, // Check every 30 seconds
    outputPath: './generated/schema.d.ts',
  });

  console.log('✓ Schema sync initialized with watch mode');

  // Your routes here
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  const server = app.listen(3000, () => {
    console.log('Server running on port 3000');
  });

  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log('\nShutting down gracefully...');
    sync.stopWatching();
    server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
