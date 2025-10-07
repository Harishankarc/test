'use server';
/**
 * @fileOverview An AI tool to identify and locate a geographic place from an image.
 *
 * - locateImage - A function that handles the image analysis and returns coordinates.
 */

import {ai} from '@/ai/genkit';
import {
  LocateImageInput,
  LocateImageInputSchema,
  LocateImageOutput,
  LocateImageOutputSchema,
} from '@/ai/schemas';

export async function locateImage(
  input: LocateImageInput
): Promise<LocateImageOutput> {
  return locateImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'locateImagePrompt',
  input: {schema: LocateImageInputSchema},
  output: {schema: LocateImageOutputSchema},
  system: `You are a geographic location expert. Your task is to analyze an image and identify the precise real-world location depicted.
You must return the common name of the place and its exact latitude and longitude.
If you cannot determine the location with high confidence, you must return latitude and longitude of 0.`,
  prompt: `Analyze the following image and return the location details.
  
Photo: {{media url=photoDataUri}}`,
});

const locateImageFlow = ai.defineFlow(
  {
    name: 'locateImageFlow',
    inputSchema: LocateImageInputSchema,
    outputSchema: LocateImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
