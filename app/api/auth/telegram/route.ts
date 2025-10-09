import { NextRequest, NextResponse } from 'next/server';
import { createOrUpdateUser, generateToken } from '@/lib/api/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { telegramId, username, firstName, lastName } = body;

    if (!telegramId) {
      return NextResponse.json(
        { error: 'Telegram ID is required' },
        { status: 400 }
      );
    }

    // Create or update user
    const user = await createOrUpdateUser({
      telegramId,
      username,
      firstName,
      lastName,
    });

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      telegramId: user.telegramId,
      plan: user.plan || 'free',
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        telegramId: user.telegramId,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        plan: user.plan,
        videosUsed: user.videosUsed,
        videosLimit: user.videosLimit,
      },
      token,
    });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
