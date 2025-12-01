'use server';
/**
 * @fileOverview An AI flow to analyze a user-uploaded image of a water sample.
 *
 * This flow provides a preliminary, AI-driven interpretation of a water sample's
 * visual characteristics (like color, turbidity) or a test strip photo.
 * It is NOT a substitute for a real lab test but serves as an early warning tool.
 *
 * - analyzeWaterSampleImage - The main function to call the analysis flow.
 */

import { ai } from '@/ai/genkit';
import {
  AnalyzeWaterSampleImageInput,
  AnalyzeWaterSampleImageInputSchema,
  AnalyzeWaterSampleImageOutput,
  AnalyzeWaterSampleImageOutputSchema,
} from '@/ai/schemas';

export async function analyzeWaterSampleImage(
  input: AnalyzeWaterSampleImageInput
): Promise<AnalyzeWaterSampleImageOutput> {
  return analyzeWaterSampleImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeWaterSampleImagePrompt',
  input: { schema: AnalyzeWaterSampleImageInputSchema },
  output: { schema: AnalyzeWaterSampleImageOutputSchema },
  system: `You are a water quality analysis assistant for rural citizens.
Your task is to analyze an image of a water sample or a water quality test strip.
Based on the visual evidence, you must provide a simple interpretation and a clear safety recommendation.

- If the image shows a water sample in a glass or bottle: Look for color (yellowish, brownish), turbidity (cloudiness, particles), or any foreign objects.
- If the image shows a test strip: Compare the colors on the strip to a standard chart (assume you have knowledge of common test strip color ranges for pH, chlorine, hardness, etc.).
- Your language must be extremely simple and direct.
- Prioritize safety above all else. If there is any doubt, recommend caution.

Example Interpretations:
- "The water in the photo appears cloudy and slightly yellow."
- "The test strip in the photo shows a very dark color for the chlorine pad, which may indicate high chlorine."
- "The water looks clear."

Example Recommendations:
- "This water may not be safe. It is best to boil it for at least 1 minute before drinking. Please wait for an official update from the Gram Panchayat."
- "The water appears safe, but this is not a final test. Continue to follow standard safety practices."
- "Due to the unusual color, please avoid drinking this water until it has been tested officially."
  `,
  prompt: `Analyze the following image of a water sample and provide your interpretation and recommendation.
  
Photo: {{media url=photoDataUri}}`,
});

const analyzeWaterSampleImageFlow = ai.defineFlow(
  {
    name: 'analyzeWaterSampleImageFlow',
    inputSchema: AnalyzeWaterSampleImageInputSchema,
    outputSchema: AnalyzeWaterSampleImageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
