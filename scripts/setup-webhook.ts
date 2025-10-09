import { setWebhook, getWebhookInfo, getBotInfo } from '../lib/api/telegram';

async function setupWebhook() {
  try {
    // Get bot info
    console.log('Getting bot info...');
    const botInfo = await getBotInfo();
    console.log('Bot info:', botInfo);
    
    // Set webhook URL (you'll need to update this with your actual domain)
    const webhookUrl = process.env.WEBHOOK_URL || 'https://thepiyushlabs.lindy.site/api/webhook/telegram';
    
    console.log(`Setting webhook to: ${webhookUrl}`);
    const result = await setWebhook(webhookUrl);
    console.log('Webhook setup result:', result);
    
    // Get webhook info to verify
    console.log('\nVerifying webhook...');
    const info = await getWebhookInfo();
    console.log('Webhook info:', info);
    
    if (info.result.url === webhookUrl) {
      console.log('\n✅ Webhook successfully configured!');
    } else {
      console.log('\n❌ Webhook configuration failed');
    }
  } catch (error) {
    console.error('Error setting up webhook:', error);
  }
}

setupWebhook();
