'use server';
/**
 * @fileOverview An AI tool to assist operators in prioritizing water leakage repairs.
 *
 * - prioritizeLeakageRepairs - A function that handles the prioritization of leakage repairs.
 */

import {ai} from '@/ai/genkit';
import {
  PrioritizeLeakageRepairsInput,
  PrioritizeLeakageRepairsInputSchema,
  PrioritizeLeakageRepairsOutput,
  PrioritizeLeakageRepairsOutputSchema,
} from '@/ai/schemas';

export async function prioritizeLeakageRepairs(
  input: PrioritizeLeakageRepairsInput
): Promise<PrioritizeLeakageRepairsOutput> {
  return prioritizeLeakageRepairsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prioritizeLeakageRepairsPrompt',
  input: {schema: PrioritizeLeakageRepairsInputSchema},
  output: {schema: PrioritizeLeakageRepairsOutputSchema},
  prompt: `You are an AI assistant helping prioritize water leakage repairs based on several factors.

  Given the following leakage reports, prioritize the repairs based on the affected population size, water loss rate, and potential impact on water quality. Provide a rationale for each assigned priority.

  Leakage Reports:
  {{#each leakageReports}}
  - Location: {{this.location}}
    Affected Population: {{this.affectedPopulation}}
    Water Loss Rate: {{this.waterLossRate}}
    Potential Water Quality Impact: {{this.potentialWaterQualityImpact}}
    GPS Coordinates: {{this.gpsCoordinates}}
  {{/each}}

  Prioritized Repairs:
  {{~#each leakageReports}}
  - Location: {{this.location}}
    Priority:
    Rationale:
  {{~/each}}
  `,
});

const prioritizeLeakageRepairsFlow = ai.defineFlow(
  {
    name: 'prioritizeLeakageRepairsFlow',
    inputSchema: PrioritizeLeakageRepairsInputSchema,
    outputSchema: PrioritizeLeakageRepairsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
