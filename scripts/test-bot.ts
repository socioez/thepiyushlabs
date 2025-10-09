import { getBotInfo, getWebhookInfo } from '../lib/api/telegram';

async function testBot() {
  try {
    console.log('🤖 Testing Telegram Bot Connection...\n');
    
    // Get bot info
    const botInfo = await getBotInfo();
    
    if (botInfo.ok) {
      console.log('✅ Bot is active!');
      console.log(`   Username: @${botInfo.result.username}`);
      console.log(`   Name: ${botInfo.result.first_name}`);
      console.log(`   ID: ${botInfo.result.id}`);
    } else {
      console.log('❌ Failed to connect to bot');
      console.log(botInfo);
    }
    
    // Get webhook info
    console.log('\n📡 Checking webhook status...\n');
    const webhookInfo = await getWebhookInfo();
    
    if (webhookInfo.ok) {
      const info = webhookInfo.result;
      console.log(`   URL: ${info.url || 'Not set'}`);
      console.log(`   Pending updates: ${info.pending_update_count}`);
      console.log(`   Last error: ${info.last_error_message || 'None'}`);
      
      if (info.url) {
        console.log('\n✅ Webhook is configured');
      } else {
        console.log('\n⚠️  Webhook is not configured. Run setup-webhook script.');
      }
    }
  } catch (error) {
    console.error('❌ Error testing bot:', error);
  }
}

testBot();
