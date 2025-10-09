import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { users, videos, processingQueue } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { generateCaptionWithGPT4o } from '@/lib/ai';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';

interface TelegramUpdate {
  update_id: number;
  message?: {
    message_id: number;
    from: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
    };
    chat: {
      id: number;
    };
    text?: string;
    photo?: Array<{
      file_id: string;
      file_size: number;
      width: number;
      height: number;
    }>;
  };
  callback_query?: {
    id: string;
    from: {
      id: number;
    };
    message: {
      message_id: number;
      chat: {
        id: number;
      };
    };
    data: string;
  };
}

async function sendTelegramMessage(chatId: number, text: string, options?: any) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'Markdown',
      ...options,
    }),
  });
}

async function getFileUrl(fileId: string): Promise<string> {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getFile?file_id=${fileId}`;
  const response = await fetch(url);
  const data = await response.json();
  
  if (data.ok) {
    return `https://api.telegram.org/file/bot${TELEGRAM_BOT_TOKEN}/${data.result.file_path}`;
  }
  
  throw new Error('Failed to get file URL');
}

async function handleStart(chatId: number, userId: number, firstName: string) {
  // Check if user exists
  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.telegramId, userId.toString()))
    .limit(1);

  if (!existingUser) {
    // Create new user with Free plan
    await db.insert(users).values({
      id: `user_${Date.now()}_${userId}`,
      telegramId: userId.toString(),
      firstName,
      plan: 'free',
      videosRemaining: 5,
      subscriptionStatus: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await sendTelegramMessage(
      chatId,
      `🎉 *Welcome to ThePiyushLabs, ${firstName}!*\n\n` +
      `Transform your product photos into stunning cinematic videos with AI!\n\n` +
      `✨ *Your Free Plan:*\n` +
      `• 5 videos per month\n` +
      `• 720p quality\n` +
      `• AI-powered captions\n\n` +
      `📸 *Get Started:*\n` +
      `Send me a product photo and I'll create a cinematic video for you!\n\n` +
      `💡 Use /help to see all commands`
    );
  } else {
    await sendTelegramMessage(
      chatId,
      `👋 *Welcome back, ${firstName}!*\n\n` +
      `📊 *Your Account:*\n` +
      `• Plan: ${existingUser.plan.toUpperCase()}\n` +
      `• Videos Remaining: ${existingUser.videosRemaining}\n\n` +
      `📸 Send me a photo to create a video!\n` +
      `💡 Use /help for more commands`
    );
  }
}

async function handleHelp(chatId: number) {
  await sendTelegramMessage(
    chatId,
    `🤖 *ThePiyushLabs Bot Commands*\n\n` +
    `📸 *Creating Videos:*\n` +
    `• Send a photo → I'll generate a cinematic video\n` +
    `• /new → Start a new video creation\n\n` +
    `📊 *Account Management:*\n` +
    `• /status → Check your account status\n` +
    `• /history → View your recent videos\n\n` +
    `ℹ️ *Information:*\n` +
    `• /help → Show this help message\n` +
    `• /start → Restart the bot\n\n` +
    `💡 *How It Works:*\n` +
    `1. Send me a product photo\n` +
    `2. I'll generate a cinematic caption\n` +
    `3. Review and edit the caption if needed\n` +
    `4. I'll create your video!\n\n` +
    `Need help? Contact: thatsocialmediamarketer@gmail.com`
  );
}

async function handleStatus(chatId: number, userId: number) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.telegramId, userId.toString()))
    .limit(1);

  if (!user) {
    await sendTelegramMessage(chatId, '❌ User not found. Please use /start first.');
    return;
  }

  const planEmoji = user.plan === 'enterprise' ? '💎' : user.plan === 'pro' ? '⭐' : '🆓';
  
  await sendTelegramMessage(
    chatId,
    `📊 *Your Account Status*\n\n` +
    `${planEmoji} *Plan:* ${user.plan.toUpperCase()}\n` +
    `🎬 *Videos Remaining:* ${user.videosRemaining}\n` +
    `📅 *Member Since:* ${user.createdAt.toLocaleDateString()}\n\n` +
    `${user.plan === 'free' ? '⬆️ Upgrade to Pro for 50 videos/month and 1080p quality!' : '✨ Enjoying your plan!'}`
  );
}

async function handleHistory(chatId: number, userId: number) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.telegramId, userId.toString()))
    .limit(1);

  if (!user) {
    await sendTelegramMessage(chatId, '❌ User not found. Please use /start first.');
    return;
  }

  const userVideos = await db
    .select()
    .from(videos)
    .where(eq(videos.userId, user.id))
    .orderBy(videos.createdAt)
    .limit(5);

  if (userVideos.length === 0) {
    await sendTelegramMessage(
      chatId,
      `📭 *No videos yet!*\n\nSend me a product photo to create your first cinematic video!`
    );
    return;
  }

  let message = `🎬 *Your Recent Videos*\n\n`;
  
  userVideos.forEach((video, index) => {
    const statusEmoji = video.status === 'completed' ? '✅' : video.status === 'processing' ? '⏳' : '❌';
    message += `${index + 1}. ${statusEmoji} ${video.status.toUpperCase()}\n`;
    message += `   Caption: "${video.caption?.substring(0, 50)}..."\n`;
    message += `   Created: ${video.createdAt.toLocaleDateString()}\n\n`;
  });

  await sendTelegramMessage(chatId, message);
}

async function handlePhoto(chatId: number, userId: number, photo: any[]) {
  try {
    // Get user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.telegramId, userId.toString()))
      .limit(1);

    if (!user) {
      await sendTelegramMessage(chatId, '❌ Please use /start first to register.');
      return;
    }

    // Check if user has videos remaining
    if (user.videosRemaining <= 0) {
      await sendTelegramMessage(
        chatId,
        `❌ *No videos remaining!*\n\n` +
        `You've used all your videos for this month.\n` +
        `Upgrade to Pro for 50 videos/month!\n\n` +
        `Contact: thatsocialmediamarketer@gmail.com`
      );
      return;
    }

    await sendTelegramMessage(chatId, '📸 *Photo received!* Analyzing and generating caption...');

    // Get the highest quality photo
    const bestPhoto = photo[photo.length - 1];
    const imageUrl = await getFileUrl(bestPhoto.file_id);

    // Generate caption using GPT-4o
    await sendTelegramMessage(chatId, '🤖 *AI is analyzing your image...*');
    const caption = await generateCaptionWithGPT4o(imageUrl);

    // Create video record
    const videoId = `video_${Date.now()}_${userId}`;
    await db.insert(videos).values({
      id: videoId,
      userId: user.id,
      imageUrl,
      caption,
      status: 'pending',
      quality: user.plan === 'enterprise' ? '4K' : user.plan === 'pro' ? '1080p' : '720p',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Add to processing queue
    await db.insert(processingQueue).values({
      id: `queue_${Date.now()}_${userId}`,
      videoId,
      userId: user.id,
      imageUrl,
      caption,
      priority: user.plan === 'enterprise' ? 3 : user.plan === 'pro' ? 2 : 1,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Update user's remaining videos
    await db
      .update(users)
      .set({
        videosRemaining: user.videosRemaining - 1,
        updatedAt: new Date(),
      })
      .where(eq(users.id, user.id));

    await sendTelegramMessage(
      chatId,
      `✨ *Caption Generated!*\n\n` +
      `"${caption}"\n\n` +
      `🎬 *Creating your video...*\n` +
      `Quality: ${user.plan === 'enterprise' ? '4K' : user.plan === 'pro' ? '1080p' : '720p'}\n` +
      `Estimated time: 30-60 seconds\n\n` +
      `I'll send you the video when it's ready! 🚀`
    );

  } catch (error) {
    console.error('Error handling photo:', error);
    await sendTelegramMessage(
      chatId,
      '❌ *Error processing your photo.*\n\nPlease try again or contact support.'
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const update: TelegramUpdate = await request.json();

    if (update.message) {
      const { message } = update;
      const chatId = message.chat.id;
      const userId = message.from.id;
      const firstName = message.from.first_name;

      // Handle commands
      if (message.text) {
        const command = message.text.toLowerCase();

        if (command === '/start') {
          await handleStart(chatId, userId, firstName);
        } else if (command === '/help') {
          await handleHelp(chatId);
        } else if (command === '/status') {
          await handleStatus(chatId, userId);
        } else if (command === '/history') {
          await handleHistory(chatId, userId);
        } else if (command === '/new') {
          await sendTelegramMessage(
            chatId,
            '📸 *Ready to create a video!*\n\nSend me a product photo and I\'ll transform it into a cinematic video.'
          );
        } else {
          await sendTelegramMessage(
            chatId,
            '❓ Unknown command. Use /help to see available commands.'
          );
        }
      }

      // Handle photos
      if (message.photo) {
        await handlePhoto(chatId, userId, message.photo);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 });
  }
}
