/**
 * AI Services Index
 * Central export for all AI-related services
 */

// OpenAI GPT-4o for caption generation
export {
  generateCaptionWithGPT4o,
  generateCaptionFromBase64,
  refineUserCaption,
  testOpenAIConnection,
} from './openai';

// Google Gemini for alternative caption generation
export {
  generateCinematicCaption,
  generateCaptionFromImage,
  refineCaptionEdit,
  testGeminiConnection,
} from './gemini';

// Video generation with Veo-3
export {
  generateVideo,
  checkVideoStatus,
  testVideoGenerationAPI,
  getQualitySettings,
} from './video-generator';

// Main caption generation function (uses GPT-4o by default)
export { generateCaptionWithGPT4o as generateCaption } from './openai';
