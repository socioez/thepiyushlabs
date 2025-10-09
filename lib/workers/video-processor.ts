/**
 * Video Processing Worker
 * Processes videos from the queue and generates them using AI
 */

import { db } from '@/lib/db';
import { processingQueue, videos, users } from '@/lib/db/schema';
import { eq, and, sql } from 'drizzle-orm';
import { generateVideo, getQualitySettings } from '@/lib/ai';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';

interface ProcessingJob {
  id: string;
  videoId: string;
  userId: string;
  telegramId: string;
  imageUrl: string;
  caption: string;
  priority: number;
  plan: string;
}

/**
 * Send video to user via Telegram
 */
async function sendVideoToTelegram(telegramId: string, videoUrl: string, caption: string): Promise<void> {
  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: telegramId,
        text: `🎉 *Your video is ready!*\n\n${caption}\n\n🎬 Video URL: ${videoUrl}\n\n_Note: This is a mock video for testing. Real video generation with Google Veo-2 will be integrated soon!_`,
        parse_mode: 'Markdown',
      }),
    });

    console.log(`✅ Video sent to Telegram user ${telegramId}`);
  } catch (error) {
    console.error(`❌ Error sending video to Telegram:`, error);
    throw error;
  }
}

/**
 * Process a single video from the queue
 */
export async function processVideoJob(job: ProcessingJob): Promise<void> {
  const { videoId, userId, telegramId, imageUrl, caption, plan } = job;

  try {
    console.log(`🎬 Processing video ${videoId} for user ${userId} (Telegram: ${telegramId})`);

    // Update video status to processing
    await db
      .update(videos)
      .set({
        status: 'processing',
        updatedAt: new Date(),
      })
      .where(eq(videos.id, videoId));

    // Update queue status to processing
    await db
      .update(processingQueue)
      .set({
        status: 'processing',
        startedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(processingQueue.videoId, videoId));

    // Get quality settings based on user's plan
    const qualitySettings = getQualitySettings(plan);

    // Generate video using AI
    console.log(`🎨 Generating video with ${qualitySettings.quality} quality...`);
    const result = await generateVideo({
      caption,
      imageUrl,
      quality: qualitySettings.quality,
      duration: 10, // 10 seconds default
    });

    console.log(`✅ Video generated successfully: ${result.videoUrl}`);

    // Update video with result
    await db
      .update(videos)
      .set({
        status: 'completed',
        videoUrl: result.videoUrl,
        telegramFileId: result.telegramFileId || null,
        completedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(videos.id, videoId));

    // Update queue status to completed
    await db
      .update(processingQueue)
      .set({
        status: 'completed',
        completedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(processingQueue.videoId, videoId));

    // Send video to user via Telegram
    console.log(`📤 Sending video to Telegram user ${telegramId}...`);
    await sendVideoToTelegram(telegramId, result.videoUrl, caption);

    // Update user's videos used count - FIX: Use SQL increment
    await db
      .update(users)
      .set({
        videosUsed: sql`${users.videosUsed} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));

    console.log(`🎉 Video ${videoId} processing completed and sent to user!`);
  } catch (error) {
    console.error(`❌ Error processing video ${videoId}:`, error);

    // Update video status to failed
    await db
      .update(videos)
      .set({
        status: 'failed',
        updatedAt: new Date(),
      })
      .where(eq(videos.id, videoId));

    // Update queue with error - FIX: Use SQL increment
    await db
      .update(processingQueue)
      .set({
        status: 'failed',
        attempts: sql`${processingQueue.attempts} + 1`,
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        updatedAt: new Date(),
      })
      .where(eq(processingQueue.videoId, videoId));

    throw error;
  }
}

/**
 * Get next job from the queue
 */
export async function getNextJob(): Promise<ProcessingJob | null> {
  try {
    // Get highest priority pending job with video details
    const result = await db
      .select({
        queueId: processingQueue.id,
        videoId: processingQueue.videoId,
        priority: processingQueue.priority,
        userId: videos.userId,
        imageUrl: videos.originalImageUrl,
        caption: videos.caption,
        telegramId: users.telegramId,
      })
      .from(processingQueue)
      .innerJoin(videos, eq(processingQueue.videoId, videos.id))
      .innerJoin(users, eq(videos.userId, users.id))
      .where(eq(processingQueue.status, 'pending'))
      .orderBy(processingQueue.priority, processingQueue.createdAt)
      .limit(1);

    if (!result || result.length === 0) {
      return null;
    }

    const job = result[0];

    // Get user's plan
    const userResult = await db
      .select({ plan: users.plan })
      .from(users)
      .where(eq(users.id, job.userId))
      .limit(1);

    return {
      id: job.queueId,
      videoId: job.videoId,
      userId: job.userId,
      telegramId: job.telegramId,
      imageUrl: job.imageUrl,
      caption: job.caption,
      priority: job.priority,
      plan: userResult[0]?.plan || 'free',
    };
  } catch (error) {
    console.error('Error getting next job:', error);
    return null;
  }
}

/**
 * Process all pending jobs in the queue
 */
export async function processQueue(): Promise<void> {
  console.log('🚀 Starting video processing queue...');

  while (true) {
    try {
      const job = await getNextJob();

      if (!job) {
        console.log('⏸️  No pending jobs, waiting...');
        await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
        continue;
      }

      console.log(`📋 Found job: Video ${job.videoId}`);
      await processVideoJob(job);
    } catch (error) {
      console.error('Error in queue processing:', error);
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait before retry
    }
  }
}

/**
 * Start the video processing worker
 */
export async function startWorker(): Promise<void> {
  console.log('🎬 Video Processing Worker Started');
  console.log('📊 Monitoring queue for new jobs...');
  
  await processQueue();
}


// Start the worker immediately when this file is executed
startWorker().catch(console.error);
