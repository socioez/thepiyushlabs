/**
 * Video Processing Worker
 * Processes videos from the queue and generates them using AI
 */

import { db } from '@/lib/db';
import { processingQueue, videos, users } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { generateVideo, getQualitySettings } from '@/lib/ai';

interface ProcessingJob {
  id: string;
  videoId: string;
  userId: string;
  imageUrl: string;
  caption: string;
  priority: number;
  plan: string;
}

/**
 * Process a single video from the queue
 */
export async function processVideoJob(job: ProcessingJob): Promise<void> {
  const { videoId, userId, imageUrl, caption, plan } = job;

  try {
    console.log(`🎬 Processing video ${videoId} for user ${userId}`);

    // Update video status to processing
    await db
      .update(videos)
      .set({
        status: 'processing',
        updatedAt: new Date(),
      })
      .where(eq(videos.id, videoId));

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

    // Update video with result
    await db
      .update(videos)
      .set({
        status: 'completed',
        videoUrl: result.videoUrl,
        thumbnailUrl: result.thumbnailUrl,
        duration: result.duration,
        updatedAt: new Date(),
      })
      .where(eq(videos.id, videoId));

    // Remove from processing queue
    await db
      .delete(processingQueue)
      .where(eq(processingQueue.videoId, videoId));

    console.log(`✅ Video ${videoId} completed successfully`);

    // TODO: Send notification to user via Telegram
    // await sendTelegramNotification(userId, videoId, result.videoUrl);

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

    // Update queue with error
    await db
      .update(processingQueue)
      .set({
        status: 'failed',
        retryCount: db.$count(processingQueue.retryCount) + 1,
        lastError: error instanceof Error ? error.message : 'Unknown error',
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
    // Get highest priority pending job
    const [job] = await db
      .select({
        id: processingQueue.id,
        videoId: processingQueue.videoId,
        userId: processingQueue.userId,
        imageUrl: processingQueue.imageUrl,
        caption: processingQueue.caption,
        priority: processingQueue.priority,
      })
      .from(processingQueue)
      .where(eq(processingQueue.status, 'pending'))
      .orderBy(processingQueue.priority, processingQueue.createdAt)
      .limit(1);

    if (!job) {
      return null;
    }

    // Get user's plan
    const [user] = await db
      .select({ plan: users.plan })
      .from(users)
      .where(eq(users.id, job.userId))
      .limit(1);

    return {
      ...job,
      plan: user?.plan || 'free',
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

// Start the worker when this file is run directly
if (require.main === module) {
  startWorker().catch(console.error);
}
