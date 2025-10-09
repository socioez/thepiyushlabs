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

    console.log(`🎉 Video ${videoId} processing completed!`);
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
        attempts: db.$count(processingQueue.attempts) + 1,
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
      })
      .from(processingQueue)
      .innerJoin(videos, eq(processingQueue.videoId, videos.id))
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
