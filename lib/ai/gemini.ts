import { GoogleGenerativeAI } from '@google/generative-ai';

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || '';
const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);

/**
 * Generate a cinematic caption for a product image
 * @param imageUrl - URL of the product image
 * @returns Generated caption
 */
export async function generateCinematicCaption(imageUrl: string): Promise<string> {
  try {
    // Use Gemini Pro Vision for image understanding
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are a professional cinematographer and video director. Analyze this product image and create a compelling, cinematic video description that would make for an engaging product showcase video.

The description should:
- Be 1-2 sentences (15-25 words)
- Focus on visual storytelling and cinematic elements
- Describe camera movements (pan, zoom, rotate, dolly)
- Include lighting and atmosphere details
- Emphasize the product's key features
- Use professional cinematography language
- Be suitable for a 5-10 second video

Example format: "Slow dolly zoom on sleek smartphone with dramatic side lighting, rotating to reveal premium metallic finish and edge-to-edge display."

Product image URL: ${imageUrl}

Generate the cinematic caption:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const caption = response.text().trim();

    return caption;
  } catch (error) {
    console.error('Error generating caption with Gemini:', error);
    throw new Error('Failed to generate caption');
  }
}

/**
 * Generate a cinematic caption from image data
 * @param imageData - Base64 encoded image data
 * @param mimeType - Image MIME type
 * @returns Generated caption
 */
export async function generateCaptionFromImage(
  imageData: string,
  mimeType: string = 'image/jpeg'
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are a professional cinematographer and video director. Analyze this product image and create a compelling, cinematic video description.

The description should:
- Be 1-2 sentences (15-25 words)
- Focus on visual storytelling and cinematic elements
- Describe camera movements (pan, zoom, rotate, dolly)
- Include lighting and atmosphere details
- Emphasize the product's key features
- Use professional cinematography language

Example: "Slow dolly zoom on sleek smartphone with dramatic side lighting, rotating to reveal premium metallic finish."

Generate the cinematic caption:`;

    const imageParts = [
      {
        inlineData: {
          data: imageData,
          mimeType,
        },
      },
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const caption = response.text().trim();

    return caption;
  } catch (error) {
    console.error('Error generating caption from image:', error);
    throw new Error('Failed to generate caption from image');
  }
}

/**
 * Enhance or refine a user-edited caption
 * @param originalCaption - Original AI-generated caption
 * @param userEdit - User's edited version
 * @returns Refined caption
 */
export async function refineCaptionEdit(
  originalCaption: string,
  userEdit: string
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are a professional video editor. The user has edited an AI-generated caption. Refine their edit to make it more cinematic and professional while preserving their intent.

Original caption: "${originalCaption}"
User's edit: "${userEdit}"

Provide a refined version that:
- Keeps the user's core message and intent
- Improves cinematography language
- Maintains 15-25 words
- Sounds professional and engaging

Refined caption:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const refinedCaption = response.text().trim();

    return refinedCaption;
  } catch (error) {
    console.error('Error refining caption:', error);
    // If refinement fails, return user's edit as-is
    return userEdit;
  }
}

/**
 * Test the Gemini API connection
 */
export async function testGeminiConnection(): Promise<boolean> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent('Hello, test connection');
    const response = await result.response;
    return !!response.text();
  } catch (error) {
    console.error('Gemini connection test failed:', error);
    return false;
  }
}
