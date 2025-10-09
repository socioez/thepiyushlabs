import { db, videos, users, processingQueue, usageAnalytics } from '@/lib/db';
import { eq, and, desc } from 'drizzle-orm';

export async function createVideo(userId: number, imageUrl: string) {
  // Check user's plan limits
  const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  if (user.videosUsed >= user.videosLimit) {
    throw new Error('Video limit reached. Please upgrade your plan.');
  }
  
  // Determine video quality based on plan
  let quality = '720p';
  if (user.plan === 'pro') quality = '1080p';
  if (user.plan === 'enterprise') quality = '4k';
  
  // Create video record
  const [video] = await db
    .insert(videos)
    .values({
      userId,
      originalImageUrl: imageUrl,
      status: 'pending',
      quality,
      metadata: {},
    })
    .returning();
  
  // Add to processing queue
  const priority = user.plan === 'enterprise' ? 10 : user.plan === 'pro' ? 5 : 0;
  
  await db.insert(processingQueue).values({
    videoId: video.id,
    priority,
    status: 'queued',
  });
  
  // Track analytics
  await db.insert(usageAnalytics).values({
    userId,
    action: 'video_created',
    metadata: { videoId: video.id, quality },
  });
  
  return video;
}

export async function updateVideoCaption(videoId: number, caption: string, edited: boolean = false) {
  const [video] = await db
    .update(videos)
    .set({
      caption,
      editedCaption: edited ? caption : null,
    })
    .where(eq(videos.id, videoId))
    .returning();
  
  if (edited) {
    await db.insert(usageAnalytics).values({
      userId: video.userId,
      action: 'caption_edited',
      metadata: { videoId },
    });
  }
  
  return video;
}

export async function completeVideo(videoId: number, videoUrl: string) {
  const [video] = await db
    .update(videos)
    .set({
      videoUrl,
      status: 'completed',
      completedAt: new Date(),
    })
    .where(eq(videos.id, videoId))
    .returning();
  
  // Update user's video count
  await db
    .update(users)
    .set({
      videosUsed: db.$count(videos, eq(videos.userId, video.userId)),
    })
    .where(eq(users.id, video.userId));
  
  // Update queue status
  await db
    .update(processingQueue)
    .set({
      status: 'completed',
      completedAt: new Date(),
    })
    .where(eq(processingQueue.videoId, videoId));
  
  return video;
}

export async function failVideo(videoId: number, errorMessage: string) {
  const [video] = await db
    .update(videos)
    .set({
      status: 'failed',
      errorMessage,
    })
    .where(eq(videos.id, videoId))
    .returning();
  
  // Update queue
  await db
    .update(processingQueue)
    .set({
      status: 'failed',
      completedAt: new Date(),
    })
    .where(eq(processingQueue.videoId, videoId));
  
  return video;
}

export async function getUserVideos(userId: number, limit: number = 20) {
  return await db
    .select()
    .from(videos)
    .where(eq(videos.userId, userId))
    .orderBy(desc(videos.createdAt))
    .limit(limit);
}

export async function getVideoById(videoId: number) {
  const [video] = await db
    .select()
    .from(videos)
    .where(eq(videos.id, videoId))
    .limit(1);
  
  return video;
}

export async function getNextQueuedVideo() {
  const [queueItem] = await db
    .select()
    .from(processingQueue)
    .where(eq(processingQueue.status, 'queued'))
    .orderBy(desc(processingQueue.priority), processingQueue.createdAt)
    .limit(1);
  
  if (!queueItem) return null;
  
  // Mark as processing
  await db
    .update(processingQueue)
    .set({
      status: 'processing',
      startedAt: new Date(),
    })
    .where(eq(processingQueue.id, queueItem.id));
  
  const video = await getVideoById(queueItem.videoId);
  
  return { queueItem, video };
}
