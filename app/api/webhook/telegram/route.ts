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

// Store user states for edit mode
const userStates = new Map<number, { action: string; videoId: number }>();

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

async function handleStart(chatId: number, userId: number, firstName: string, username?: string) {
  // Check if user exists
  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.telegramId, userId.toString()))
    .limit(1);

  if (!existingUser) {
    // Create new user with Free plan - let database auto-generate ID
    await db.insert(users).values({
      telegramId: userId.toString(),
      username: username || null,
      firstName: firstName,
      plan: 'free',
      videosUsed: 0,
      videosLimit: 5,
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
      `📸 *How to get started:*\n` +
      `1. Send me a product photo\n` +
      `2. I'll generate a cinematic caption\n` +
      `3. Approve or edit the caption\n` +
      `4. Get your stunning video!\n\n` +
      `Ready to create your first video? Send me a photo! 📷`
    );
  } else {
    await sendTelegramMessage(
      chatId,
      `👋 Welcome back, ${firstName}!\n\n` +
      `You have *${existingUser.videosLimit - existingUser.videosUsed} videos* remaining this month.\n\n` +
      `Send me a product photo to create a stunning video! 📷`
    );
  }
}

async function handlePhoto(
  chatId: number,
  userId: number,
  photoFileId: string,
  messageId: number
) {
  try {
    // Check user's remaining videos
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.telegramId, userId.toString()))
      .limit(1);

    if (!user) {
      await sendTelegramMessage(chatId, 'Please send /start first to register!');
      return;
    }

    if (user.videosUsed >= user.videosLimit) {
      await sendTelegramMessage(
        chatId,
        `⚠️ You've reached your monthly limit of ${user.videosLimit} videos.\n\n` +
        `Upgrade to Pro for unlimited videos! 🚀`
      );
      return;
    }

    await sendTelegramMessage(chatId, '📸 Photo received! Analyzing and generating caption...');

    // Get photo URL
    const photoUrl = await getFileUrl(photoFileId);

    // Generate caption using GPT-4o
    const caption = await generateCaptionWithGPT4o(photoUrl);

    // Create video record
    const [video] = await db
      .insert(videos)
      .values({
        userId: user.id,
        telegramFileId: photoFileId,
        originalImageUrl: photoUrl,
        caption,
        status: 'pending_approval',
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    // Send caption for approval
    await sendTelegramMessage(
      chatId,
      `✨ *Generated Caption:*\n\n${caption}\n\n` +
      `Do you want to use this caption?`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '✅ Approve', callback_data: `approve_${video.id}` },
              { text: '✏️ Edit', callback_data: `edit_${video.id}` },
            ],
          ],
        },
      }
    );
  } catch (error) {
    console.error('Photo handling error:', error);
    await sendTelegramMessage(
      chatId,
      '❌ Sorry, there was an error processing your photo. Please try again.'
    );
  }
}

async function handleTextMessage(chatId: number, userId: number, text: string) {
  // Check if user is in edit mode
  const userState = userStates.get(userId);
  
  if (userState && userState.action === 'editing_caption') {
    const videoId = userState.videoId;
    
    // Update the video caption
    await db
      .update(videos)
      .set({ caption: text, updatedAt: new Date() })
      .where(eq(videos.id, videoId));
    
    // Clear user state
    userStates.delete(userId);
    
    // Send confirmation with approve button
    await sendTelegramMessage(
      chatId,
      `✅ *Caption updated!*\n\n${text}\n\n` +
      `Ready to create your video?`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '✅ Approve & Create Video', callback_data: `approve_${videoId}` },
              { text: '✏️ Edit Again', callback_data: `edit_${videoId}` },
            ],
          ],
        },
      }
    );
  } else {
    // Not in edit mode, send help message
    await sendTelegramMessage(
      chatId,
      '📷 Send me a product photo to create a stunning video!\n\n' +
      'Or use /start to see your account info.'
    );
  }
}

async function handleCallbackQuery(callbackQueryId: string, data: string, chatId: number, userId: number) {
  try {
    const [action, videoIdStr] = data.split('_');
    const videoId = parseInt(videoIdStr);

    if (action === 'approve') {
      // Update video status and add to processing queue
      await db
        .update(videos)
        .set({ status: 'queued', updatedAt: new Date() })
        .where(eq(videos.id, videoId));

      await db.insert(processingQueue).values({
        videoId,
        status: 'pending',
        priority: 0,
        attempts: 0,
        maxAttempts: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await sendTelegramMessage(
        chatId,
        '✅ Caption approved! Your video is now in the queue.\n\n' +
        'Processing usually takes 2-5 minutes. I\'ll send you the video when it\'s ready! 🎬'
      );

      // Clear user state if exists
      userStates.delete(userId);

      // Answer callback query
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ callback_query_id: callbackQueryId }),
      });
    } else if (action === 'edit') {
      // Get current caption
      const [video] = await db
        .select()
        .from(videos)
        .where(eq(videos.id, videoId))
        .limit(1);

      if (!video) {
        await sendTelegramMessage(chatId, '❌ Video not found. Please try again.');
        return;
      }

      // Set user state to editing mode
      userStates.set(userId, { action: 'editing_caption', videoId });

      // Ask user to send new caption
      await sendTelegramMessage(
        chatId,
        `✏️ *Edit Caption*\n\n` +
        `Current caption:\n${video.caption}\n\n` +
        `Please send me your new caption as a text message.`
      );

      // Answer callback query
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          callback_query_id: callbackQueryId,
          text: 'Send me your new caption!'
        }),
      });
    }
  } catch (error) {
    console.error('Callback query error:', error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const update: TelegramUpdate = await request.json();

    // Handle regular messages
    if (update.message) {
      const { message } = update;
      const chatId = message.chat.id;
      const userId = message.from.id;
      const firstName = message.from.first_name;
      const username = message.from.username;

      // Handle /start command
      if (message.text === '/start') {
        await handleStart(chatId, userId, firstName, username);
        return NextResponse.json({ ok: true });
      }

      // Handle photo
      if (message.photo && message.photo.length > 0) {
        const largestPhoto = message.photo[message.photo.length - 1];
        await handlePhoto(chatId, userId, largestPhoto.file_id, message.message_id);
        return NextResponse.json({ ok: true });
      }

      // Handle text messages (for caption editing)
      if (message.text) {
        await handleTextMessage(chatId, userId, message.text);
        return NextResponse.json({ ok: true });
      }
    }

    // Handle callback queries (button clicks)
    if (update.callback_query) {
      const { callback_query } = update;
      await handleCallbackQuery(
        callback_query.id,
        callback_query.data,
        callback_query.message.chat.id,
        callback_query.from.id
      );
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 });
  }
}
