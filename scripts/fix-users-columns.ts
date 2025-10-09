import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { sql } from 'drizzle-orm';

async function fixUsersColumns() {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    console.error('❌ DATABASE_URL not set');
    process.exit(1);
  }

  console.log('🔌 Connecting to database...');
  const client = postgres(databaseUrl);
  const db = drizzle(client);

  try {
    console.log('📝 Fixing users table columns...');
    
    // Drop the old videos_generated column if it exists
    await db.execute(sql`
      ALTER TABLE users DROP COLUMN IF EXISTS videos_generated
    `);
    console.log('✅ Dropped videos_generated column');
    
    // Add videos_used column
    await db.execute(sql`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS videos_used INTEGER DEFAULT 0 NOT NULL
    `);
    console.log('✅ Added videos_used column');
    
    // Make sure videos_limit exists
    await db.execute(sql`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS videos_limit INTEGER DEFAULT 5 NOT NULL
    `);
    console.log('✅ Ensured videos_limit column exists');
    
    // Add subscription_ends_at if missing
    await db.execute(sql`
      ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_ends_at TIMESTAMP
    `);
    console.log('✅ Added subscription_ends_at column');
    
    console.log('');
    console.log('🎉 Users table columns fixed successfully!');
    
  } catch (error) {
    console.error('❌ Error fixing columns:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

fixUsersColumns();
