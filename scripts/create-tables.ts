import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { sql } from 'drizzle-orm';

async function createTables() {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    console.error('❌ DATABASE_URL not set');
    process.exit(1);
  }

  console.log('🔌 Connecting to database...');
  const client = postgres(databaseUrl);
  const db = drizzle(client);

  try {
    console.log('📝 Creating tables...');
    
    // Create users table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        telegram_id BIGINT UNIQUE NOT NULL,
        username TEXT,
        first_name TEXT,
        last_name TEXT,
        plan TEXT DEFAULT 'free',
        videos_generated INTEGER DEFAULT 0,
        videos_limit INTEGER DEFAULT 5,
        subscription_status TEXT DEFAULT 'active',
        subscription_expires_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        last_active_at TIMESTAMP DEFAULT NOW()
      )
    `);
    console.log('✅ users table created');

    // Create videos table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS videos (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        telegram_message_id BIGINT,
        photo_url TEXT NOT NULL,
        caption TEXT,
        video_url TEXT,
        status TEXT DEFAULT 'pending',
        error_message TEXT,
        processing_started_at TIMESTAMP,
        processing_completed_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        metadata JSONB
      )
    `);
    console.log('✅ videos table created');

    // Create processing_queue table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS processing_queue (
        id SERIAL PRIMARY KEY,
        video_id INTEGER REFERENCES videos(id),
        status TEXT DEFAULT 'pending',
        priority INTEGER DEFAULT 0,
        retry_count INTEGER DEFAULT 0,
        max_retries INTEGER DEFAULT 3,
        error_message TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);
    console.log('✅ processing_queue table created');

    // Create usage_analytics table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS usage_analytics (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        action TEXT NOT NULL,
        metadata JSONB,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
    console.log('✅ usage_analytics table created');

    // Create api_keys table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS api_keys (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        key TEXT UNIQUE NOT NULL,
        name TEXT,
        is_active BOOLEAN DEFAULT true,
        last_used_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW(),
        expires_at TIMESTAMP
      )
    `);
    console.log('✅ api_keys table created');

    // Create subscriptions table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS subscriptions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        plan TEXT NOT NULL,
        status TEXT DEFAULT 'active',
        amount NUMERIC(10, 2),
        currency TEXT DEFAULT 'USD',
        billing_cycle TEXT,
        payment_method TEXT,
        payment_id TEXT,
        started_at TIMESTAMP DEFAULT NOW(),
        expires_at TIMESTAMP,
        cancelled_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
    console.log('✅ subscriptions table created');

    // Create contact_messages table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT,
        message TEXT NOT NULL,
        status TEXT DEFAULT 'new',
        replied_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
    console.log('✅ contact_messages table created');

    console.log('');
    console.log('🎉 All 7 tables created successfully!');
    console.log('');
    console.log('Tables:');
    console.log('  ✅ users');
    console.log('  ✅ videos');
    console.log('  ✅ processing_queue');
    console.log('  ✅ usage_analytics');
    console.log('  ✅ api_keys');
    console.log('  ✅ subscriptions');
    console.log('  ✅ contact_messages');
    
  } catch (error) {
    console.error('❌ Error creating tables:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

createTables();
