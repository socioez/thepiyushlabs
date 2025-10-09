/**
 * Test AI Services
 * Tests OpenAI GPT-4o and Google Gemini connections
 */

import { testOpenAIConnection, testGeminiConnection, testVideoGenerationAPI } from '@/lib/ai';

async function testAIServices() {
  console.log('🧪 Testing AI Services...\n');

  // Test OpenAI GPT-4o
  console.log('1️⃣ Testing OpenAI GPT-4o...');
  try {
    const openaiResult = await testOpenAIConnection();
    if (openaiResult) {
      console.log('✅ OpenAI GPT-4o: Connected\n');
    } else {
      console.log('❌ OpenAI GPT-4o: Failed\n');
    }
  } catch (error) {
    console.log('❌ OpenAI GPT-4o: Error -', error);
  }

  // Test Google Gemini
  console.log('2️⃣ Testing Google Gemini...');
  try {
    const geminiResult = await testGeminiConnection();
    if (geminiResult) {
      console.log('✅ Google Gemini: Connected\n');
    } else {
      console.log('❌ Google Gemini: Failed\n');
    }
  } catch (error) {
    console.log('❌ Google Gemini: Error -', error);
  }

  // Test Video Generation API
  console.log('3️⃣ Testing Video Generation API...');
  try {
    const videoResult = await testVideoGenerationAPI();
    if (videoResult) {
      console.log('✅ Video Generation API: Configured\n');
    } else {
      console.log('❌ Video Generation API: Failed\n');
    }
  } catch (error) {
    console.log('❌ Video Generation API: Error -', error);
  }

  console.log('🎉 AI Services Test Complete!');
}

testAIServices().catch(console.error);
