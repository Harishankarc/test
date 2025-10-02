/**
 * @fileOverview This file contains the Zod schemas and TypeScript types for the AI flows.
 * By centralizing them here, we avoid issues with "use server" directives in the flow files.
 */
import {z} from 'genkit';

// Schemas for jalaSurakshaAssistant flow
export const JalaSurakshaAssistantInputSchema = z.object({
  query: z.string().describe("The user's question or message to the assistant."),
});
export type JalaSurakshaAssistantInput = z.infer<
  typeof JalaSurakshaAssistantInputSchema
>;

export const JalaSurakshaAssistantOutputSchema = z.object({
  response: z.string().describe("The assistant's helpful and friendly reply."),
});
export type JalaSurakshaAssistantOutput = z.infer<
  typeof JalaSurakshaAssistantOutputSchema
>;


// Schemas for prioritizeLeakageRepairs flow
export const PrioritizeLeakageRepairsInputSchema = z.object({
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

export const PrioritizeLeakageRepairsOutputSchema = z.object({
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


// Schemas for analyzeWaterQualityIssue flow
export const WaterQualityIssueAnalysisInputSchema = z.object({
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

export const WaterQualityIssueAnalysisOutputSchema = z.object({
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
