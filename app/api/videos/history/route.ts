import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/api/auth';
import { getVideoHistory } from '@/lib/api/videos';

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

    const videos = await getVideoHistory(payload.userId);

    return NextResponse.json({
      success: true,
      videos,
    });
  } catch (error: any) {
    console.error('Get video history error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get video history' },
      { status: 500 }
    );
  }
}
