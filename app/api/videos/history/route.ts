import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/api/auth';
import { getUserVideos } from '@/lib/api/videos';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20');

    const videos = await getUserVideos(payload.userId, limit);

    return NextResponse.json({
      success: true,
      videos: videos.map(v => ({
        id: v.id,
        status: v.status,
        caption: v.caption,
        videoUrl: v.videoUrl,
        quality: v.quality,
        createdAt: v.createdAt,
        completedAt: v.completedAt,
      })),
    });
  } catch (error) {
    console.error('Get video history error:', error);
    return NextResponse.json(
      { error: 'Failed to get video history' },
      { status: 500 }
    );
  }
}
