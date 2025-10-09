import { pgTable, text, serial, integer, timestamp, boolean, jsonb, varchar } from 'drizzle-orm/pg-core';

// Users table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  telegramId: varchar('telegram_id', { length: 255 }).unique().notNull(),
  username: varchar('username', { length: 255 }),
  firstName: varchar('first_name', { length: 255 }),
  lastName: varchar('last_name', { length: 255 }),
  email: varchar('email', { length: 255 }),
  plan: varchar('plan', { length: 50 }).default('free').notNull(), // free, pro, enterprise
  videosUsed: integer('videos_used').default(0).notNull(),
  videosLimit: integer('videos_limit').default(5).notNull(),
  subscriptionStatus: varchar('subscription_status', { length: 50 }).default('active'), // active, cancelled, expired
  subscriptionEndsAt: timestamp('subscription_ends_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Videos table
export const videos = pgTable('videos', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  telegramFileId: varchar('telegram_file_id', { length: 255 }),
  originalImageUrl: text('original_image_url'),
  videoUrl: text('video_url'),
  caption: text('caption'),
  editedCaption: text('edited_caption'),
  status: varchar('status', { length: 50 }).default('pending').notNull(), // pending, processing, completed, failed
  quality: varchar('quality', { length: 50 }).default('720p'), // 720p, 1080p, 4k
  metadata: jsonb('metadata'), // Store additional data like processing time, AI model versions, etc.
  errorMessage: text('error_message'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  completedAt: timestamp('completed_at'),
});

// Processing Queue table
export const processingQueue = pgTable('processing_queue', {
  id: serial('id').primaryKey(),
  videoId: integer('video_id').references(() => videos.id).notNull(),
  priority: integer('priority').default(0).notNull(), // Higher number = higher priority
  status: varchar('status', { length: 50 }).default('queued').notNull(), // queued, processing, completed, failed
  attempts: integer('attempts').default(0).notNull(),
  maxAttempts: integer('max_attempts').default(3).notNull(),
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Usage Analytics table
export const usageAnalytics = pgTable('usage_analytics', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  action: varchar('action', { length: 100 }).notNull(), // video_created, caption_edited, video_downloaded, etc.
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// API Keys table (for Enterprise customers)
export const apiKeys = pgTable('api_keys', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  key: varchar('key', { length: 255 }).unique().notNull(),
  name: varchar('name', { length: 255 }),
  isActive: boolean('is_active').default(true).notNull(),
  lastUsedAt: timestamp('last_used_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  expiresAt: timestamp('expires_at'),
});

// Subscriptions table
export const subscriptions = pgTable('subscriptions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  plan: varchar('plan', { length: 50 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(), // active, cancelled, expired, trial
  startDate: timestamp('start_date').defaultNow().notNull(),
  endDate: timestamp('end_date'),
  autoRenew: boolean('auto_renew').default(true).notNull(),
  paymentMethod: varchar('payment_method', { length: 100 }),
  amount: integer('amount'), // in cents
  currency: varchar('currency', { length: 10 }).default('USD'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Contact Messages table
export const contactMessages = pgTable('contact_messages', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  subject: varchar('subject', { length: 500 }).notNull(),
  message: text('message').notNull(),
  status: varchar('status', { length: 50 }).default('new').notNull(), // new, read, replied, archived
  repliedAt: timestamp('replied_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
