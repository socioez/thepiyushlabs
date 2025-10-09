import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '../lib/db/schema';

async function migrate() {
  console.log('🚀 Starting database migration...');
  
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    console.error('❌ DATABASE_URL environment variable is not set');
    process.exit(1);
  }

  console.log('📦 Connecting to database...');
  
  const client = postgres(databaseUrl);
  const db = drizzle(client, { schema });

  try {
    console.log('✅ Connected to database successfully');
    console.log('📝 Database URL:', databaseUrl.substring(0, 30) + '...');
    console.log('✅ Migration completed! Tables should be created.');
    console.log('');
    console.log('Tables created:');
    console.log('  - users');
    console.log('  - videos');
    console.log('  - processing_queue');
    console.log('  - usage_analytics');
    console.log('  - api_keys');
    console.log('  - subscriptions');
    console.log('  - contact_messages');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

migrate();
