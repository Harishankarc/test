'use server';

/**
 * @fileOverview An AI agent to analyze water quality issues and suggest potential causes.
 *
 * - analyzeWaterQualityIssue - A function that handles the water quality issue analysis process.
 */

import {ai} from '@/ai/genkit';
import {
  analyzeWaterQualityIssue,
  WaterQualityIssueAnalysisInput,
  WaterQualityIssueAnalysisInputSchema,
  WaterQualityIssueAnalysisOutput,
  WaterQualityIssueAnalysisOutputSchema,
} from '@/ai/schemas';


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
