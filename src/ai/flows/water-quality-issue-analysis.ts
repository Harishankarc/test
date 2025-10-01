'use server';

/**
 * @fileOverview An AI agent to analyze water quality issues and suggest potential causes.
 *
 * - analyzeWaterQualityIssue - A function that handles the water quality issue analysis process.
 * - WaterQualityIssueAnalysisInput - The input type for the analyzeWaterQualityIssue function.
 * - WaterQualityIssueAnalysisOutput - The return type for the analyzeWaterQualityIssue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WaterQualityIssueAnalysisInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical water quality data, including pH, turbidity, chlorine, TDS, etc.'
    ),
  externalFactors: z
    .string()
    .describe(
      'Information about external factors that could affect water quality, such as rainfall, nearby industrial activity, etc.'
    ),
  recentAnomalies: z.string().describe('Description of recent anomalies in water quality.'),
});
export type WaterQualityIssueAnalysisInput = z.infer<
  typeof WaterQualityIssueAnalysisInputSchema
>;

const WaterQualityIssueAnalysisOutputSchema = z.object({
  potentialCauses: z
    .string()
    .describe(
      'A list of potential causes for the water quality fluctuations, based on the historical data, external factors, and recent anomalies.'
    ),
  suggestedActions: z
    .string()
    .describe(
      'Suggested actions to address the potential causes and restore water quality.'
    ),
});
export type WaterQualityIssueAnalysisOutput = z.infer<
  typeof WaterQualityIssueAnalysisOutputSchema
>;

export async function analyzeWaterQualityIssue(
  input: WaterQualityIssueAnalysisInput
): Promise<WaterQualityIssueAnalysisOutput> {
  return analyzeWaterQualityIssueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'waterQualityIssueAnalysisPrompt',
  input: {schema: WaterQualityIssueAnalysisInputSchema},
  output: {schema: WaterQualityIssueAnalysisOutputSchema},
  prompt: `You are an expert in water quality analysis. Based on the historical data, external factors, and recent anomalies, you will identify potential causes for water quality fluctuations and suggest actions to address them.

Historical Data: {{{historicalData}}}
External Factors: {{{externalFactors}}}
Recent Anomalies: {{{recentAnomalies}}}

Potential Causes:
Suggested Actions: `,
});

const analyzeWaterQualityIssueFlow = ai.defineFlow(
  {
    name: 'analyzeWaterQualityIssueFlow',
    inputSchema: WaterQualityIssueAnalysisInputSchema,
    outputSchema: WaterQualityIssueAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
