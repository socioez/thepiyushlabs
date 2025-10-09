import { NextRequest, NextResponse } from 'next/server';
import { setWebhook, getWebhookInfo, deleteWebhook } from '@/lib/api/telegram';

// Set webhook
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { webhookUrl } = body;
    
    if (!webhookUrl) {
      return NextResponse.json(
        { error: 'Webhook URL is required' },
        { status: 400 }
      );
    }
    
    const result = await setWebhook(webhookUrl);
    
    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error('Set webhook error:', error);
    return NextResponse.json(
      { error: 'Failed to set webhook' },
      { status: 500 }
    );
  }
}

// Get webhook info
export async function GET(request: NextRequest) {
  try {
    const info = await getWebhookInfo();
    
    return NextResponse.json({
      success: true,
      info,
    });
  } catch (error) {
    console.error('Get webhook info error:', error);
    return NextResponse.json(
      { error: 'Failed to get webhook info' },
      { status: 500 }
    );
  }
}

// Delete webhook
export async function DELETE(request: NextRequest) {
  try {
    const result = await deleteWebhook();
    
    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error('Delete webhook error:', error);
    return NextResponse.json(
      { error: 'Failed to delete webhook' },
      { status: 500 }
    );
  }
}
