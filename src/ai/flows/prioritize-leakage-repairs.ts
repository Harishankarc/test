'use server';
/**
 * @fileOverview An AI tool to assist operators in prioritizing water leakage repairs.
 *
 * - prioritizeLeakageRepairs - A function that handles the prioritization of leakage repairs.
 * - PrioritizeLeakageRepairsInput - The input type for the prioritizeLeakageRepairs function.
 * - PrioritizeLeakageRepairsOutput - The return type for the prioritizeLeakageRepairs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeLeakageRepairsInputSchema = z.object({
  leakageReports: z
    .array(
      z.object({
        location: z.string().describe('The location of the leakage.'),
        affectedPopulation: z
          .number()
          .describe('The number of people affected by the leakage.'),
        waterLossRate: z
          .string()
          .describe('The estimated water loss rate (e.g., liters per hour).'),
        potentialWaterQualityImpact: z
          .string()
          .describe(
            'A description of the potential impact on water quality due to the leakage.'
          ),
        gpsCoordinates: z
          .string()
          .describe('GPS coordinates of the leakage location.'),
      })
    )
    .describe('A list of leakage reports to prioritize.'),
});
export type PrioritizeLeakageRepairsInput = z.infer<
  typeof PrioritizeLeakageRepairsInputSchema
>;

const PrioritizeLeakageRepairsOutputSchema = z.object({
  prioritizedRepairs: z
    .array(
      z.object({
        location: z.string().describe('The location of the leakage.'),
        priority: z
          .string()
          .describe(
            'The priority level for repairing the leakage (e.g., High, Medium, Low).'
          ),
        rationale: z
          .string()
          .describe(
            'The rationale for the assigned priority, considering affected population, water loss rate, and potential water quality impact.'
          ),
      })
    )
    .describe('A list of prioritized leakage repairs with rationales.'),
});
export type PrioritizeLeakageRepairsOutput = z.infer<
  typeof PrioritizeLeakageRepairsOutputSchema
>;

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
