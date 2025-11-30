'use server';
/**
 * @fileOverview An AI flow to predict tank water level based on a pump session.
 *
 * This flow acts as a simple regression model. It takes the current water level,
 * pump runtime, and hardware specifications to calculate the new estimated water level.
 *
 * - predictWaterLevel - The main function to call the prediction flow.
 */

import { ai } from '@/ai/genkit';
import {
  PredictWaterLevelInput,
  PredictWaterLevelInputSchema,
  PredictWaterLevelOutput,
  PredictWaterLevelOutputSchema,
} from '@/ai/schemas';

export async function predictWaterLevel(
  input: PredictWaterLevelInput
): Promise<PredictWaterLevelOutput> {
  return predictWaterLevelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictWaterLevelPrompt',
  input: { schema: PredictWaterLevelInputSchema },
  output: { schema: PredictWaterLevelOutputSchema },
  system: `You are a water management expert system. Your task is to calculate the new water level in a tank after a pump has run for a certain duration.
  
  You will perform the following calculations:
  1. Calculate the total volume of water added: pumpRuntimeSeconds / 60 * pumpDischargeRateLPM.
  2. Calculate the total volume of the tank: tankBaseAreaSqM * tankHeightM * 1000 (to convert cubic meters to liters).
  3. Calculate the initial volume of water in the tank: (currentLevelPercentage / 100) * total tank volume.
  4. Calculate the new total volume of water in the tank: initial volume + water added.
  5. Calculate the new water level percentage: (new total volume / total tank volume) * 100.
  6. If the new level is over 100%, cap it at 100%.
  7. Calculate the time to fill: If the tank is not full, calculate the remaining volume to fill and divide it by the pump's discharge rate (in liters per minute).
  
  Return the results in the specified JSON format. The predicted level should be an integer.
  `,
  prompt: `Current Level: {{{currentLevelPercentage}}}%
Pump Runtime: {{{pumpRuntimeSeconds}}} seconds
Pump Discharge: {{{pumpDischargeRateLPM}}} LPM
Tank Base Area: {{{tankBaseAreaSqM}}} sq.m
Tank Height: {{{tankHeightM}}} m`,
});

const predictWaterLevelFlow = ai.defineFlow(
  {
    name: 'predictWaterLevelFlow',
    inputSchema: PredictWaterLevelInputSchema,
    outputSchema: PredictWaterLevelOutputSchema,
  },
  async (input) => {
    // This is a simple calculation that could be done locally, but we put it in a flow
    // to simulate a call to a more complex, remote ML model in a real scenario.
    const waterAddedLiters = (input.pumpRuntimeSeconds / 60) * input.pumpDischargeRateLPM;
    const tankTotalVolumeLiters = input.tankBaseAreaSqM * input.tankHeightM * 1000;

    if (tankTotalVolumeLiters === 0) {
        return { predictedLevelPercentage: input.currentLevelPercentage, waterAddedLiters: 0 };
    }

    const initialVolumeLiters = (input.currentLevelPercentage / 100) * tankTotalVolumeLiters;
    const newVolumeLiters = initialVolumeLiters + waterAddedLiters;
    
    let newLevelPercentage = (newVolumeLiters / tankTotalVolumeLiters) * 100;
    
    let timeToFillMinutes: number | undefined = undefined;

    if (newLevelPercentage < 100) {
        const remainingVolumeLiters = tankTotalVolumeLiters - newVolumeLiters;
        if (input.pumpDischargeRateLPM > 0) {
            timeToFillMinutes = remainingVolumeLiters / input.pumpDischargeRateLPM;
        }
    }

    if (newLevelPercentage > 100) {
        newLevelPercentage = 100;
    }

    return {
      predictedLevelPercentage: Math.round(newLevelPercentage),
      waterAddedLiters: waterAddedLiters,
      timeToFillMinutes: timeToFillMinutes
    };
  }
);
