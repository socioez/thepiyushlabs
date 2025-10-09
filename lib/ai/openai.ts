import OpenAI from 'openai';

// Validate API key exists
if (!process.env.OPENAI_API_KEY) {
  console.error('OPENAI_API_KEY environment variable is not set');
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

/**
 * Generate a cinematic caption using GPT-4o with vision
 * @param imageUrl - URL of the product image
 * @returns Generated caption
 */
export async function generateCaptionWithGPT4o(imageUrl: string): Promise<string> {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OpenAI API key is required');
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are a professional cinematographer and video director. Create compelling, cinematic video descriptions for product showcase videos.

Your descriptions should:
- Be 1-2 sentences (15-25 words)
- Focus on visual storytelling and cinematic elements
- Describe camera movements (pan, zoom, rotate, dolly, tracking shot)
- Include lighting and atmosphere details
- Emphasize the product's key features
- Use professional cinematography language
- Be suitable for a 5-10 second video

Example: "Slow dolly zoom on sleek smartphone with dramatic side lighting, rotating to reveal premium metallic finish and edge-to-edge display."`
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Analyze this product image and create a cinematic video description:'
            },
            {
              type: 'image_url',
              image_url: {
                url: imageUrl,
              }
            }
          ]
        }
      ],
      max_tokens: 100,
      temperature: 0.7,
    });

    const caption = response.choices[0]?.message?.content?.trim() || '';
    return caption;
  } catch (error) {
    console.error('Error generating caption with GPT-4o:', error);
    throw new Error('Failed to generate caption with GPT-4o');
  }
}

/**
 * Generate a cinematic caption from base64 image data
 * @param imageData - Base64 encoded image data
 * @param mimeType - Image MIME type
 * @returns Generated caption
 */
export async function generateCaptionFromBase64(
  imageData: string,
  mimeType: string = 'image/jpeg'
): Promise<string> {
  try {
    const dataUrl = `data:${mimeType};base64,${imageData}`;
    return await generateCaptionWithGPT4o(dataUrl);
  } catch (error) {
    console.error('Error generating caption from base64:', error);
    throw new Error('Failed to generate caption from base64 image');
  }
}

/**
 * Refine a user-edited caption
 * @param originalCaption - Original AI-generated caption
 * @param userEdit - User's edited version
 * @returns Refined caption
 */
export async function refineUserCaption(
  originalCaption: string,
  userEdit: string
): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a professional video editor. Refine user-edited captions to make them more cinematic while preserving their intent. Keep it 15-25 words.'
        },
        {
          role: 'user',
          content: `Original caption: "${originalCaption}"\nUser's edit: "${userEdit}"\n\nProvide a refined version that keeps the user's intent but improves cinematography language:`
        }
      ],
      max_tokens: 100,
      temperature: 0.5,
    });

    const refinedCaption = response.choices[0]?.message?.content?.trim() || userEdit;
    return refinedCaption;
  } catch (error) {
    console.error('Error refining caption:', error);
    // If refinement fails, return user's edit as-is
    return userEdit;
  }
}

/**
 * Test OpenAI API connection
 */
export async function testOpenAIConnection(): Promise<boolean> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: 'Hello, test connection' }],
      max_tokens: 10,
    });
    return !!response.choices[0]?.message?.content;
  } catch (error) {
    console.error('OpenAI connection test failed:', error);
    return false;
  }
}
