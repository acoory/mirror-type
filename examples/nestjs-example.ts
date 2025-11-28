/**
 * Example: Using mirror-type with NestJS
 */

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { initMirrorTypeSync } from 'mirror-type';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Initialize schema sync on application startup
  try {
    const sync = await initMirrorTypeSync({
      mode: 'backend',
      db: {
        url: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/mydb',
        type: 'postgres',
      },
      privateKey: process.env.MIRROR_TYPE_PRIVATE_KEY || 'your-private-key',
      outputPath: './generated/schema.d.ts',
    });

    console.log('✓ Schema sync initialized');
  } catch (error) {
    console.error('Failed to initialize schema sync:', error);
    // Don't crash the app if schema sync fails
  }

  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}

bootstrap();
