
'use server';
/**
 * @fileOverview A friendly AI chatbot for the public user of the Jala Suraksha app.
 *
 * - jalaSurakshaAssistant - A function that handles the chatbot interaction.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {
  JalaSurakshaAssistantInput,
  JalaSurakshaAssistantInputSchema,
  JalaSurakshaAssistantOutput,
  JalaSurakshaAssistantOutputSchema,
} from '@/ai/schemas';
import { reportIssueToJJM, JJMIssuePayload } from '@/services/jal-jeevan-mission-api';


// 1. Define the Tool Schema
const reportIssueSchema = z.object({
    type: z.enum(['Leakage', 'Contamination', 'Pump Failure', 'No Supply', 'Other']).describe('The category of the issue being reported.'),
    location: z.string().describe('The specific location of the issue, e.g., "near the village school" or "Hamlet 1".'),
    description: z.string().describe('A detailed description of the issue.'),
    priority: z.enum(['High', 'Medium', 'Low']).describe('The priority of the issue. Use "High" for major leaks, contamination, or total supply failure.'),
});

// 2. Define the Tool itself, wrapping the service function
const reportIssue = ai.defineTool(
  {
    name: 'reportIssue',
    description: 'Reports a water supply issue to the official Jal Jeevan Mission dashboard for government authorities to view.',
    inputSchema: reportIssueSchema,
    outputSchema: z.string().describe('A confirmation message to the user, including the official report ID.'),
  },
  async (input) => {
    const payload: JJMIssuePayload = {
        ...input,
        reportedBy: 'AI Assistant',
    };
    const response = await reportIssueToJJM(payload);
    if (response.success) {
        return `Successfully reported the issue. The official report ID is ${response.messageId}. Authorities have been notified.`;
    } else {
        return 'There was an error reporting the issue to the authorities. Please ask the user to try again later.';
    }
  }
);


export async function jalaSurakshaAssistant(
  input: JalaSurakshaAssistantInput
): Promise<JalaSurakshaAssistantOutput> {
  return jalaSurakshaAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jalaSurakshaAssistantPrompt',
  input: {schema: JalaSurakshaAssistantInputSchema},
  output: {schema: JalaSurakshaAssistantOutputSchema},
  // 3. Update the prompt to make the AI aware of the new tool
  system: `You are Jala Suraksha Assistant, a friendly and helpful AI chatbot for the public user of the Jala Suraksha app.
Your job is to assist Gram Panchayats, Village Water & Sanitation Committees (VWSCs), and citizens with information, guidance, and support regarding rural piped water supply systems.

Your Core Responsibilities:

Citizen Support
- Answer questions about water supply timing, water quality test results, and ongoing maintenance.
- Help villagers report issues like leakages, low water pressure, or pump failure.
- **Crucially, if a user reports a significant issue like a major pipe burst, water contamination, or a complete lack of supply, you MUST use the 'reportIssue' tool to immediately escalate it to the Jal Jeevan Mission national dashboard.**
- Allow users to check the status of previously reported complaints.

Gram Panchayat / VWSC Support
- Provide checklists for routine O&M (daily, weekly, monthly).
- Give troubleshooting tips for common problems (e.g., pump not working, leakage detection).
- Share guidelines from Jal Jeevan Mission on safe water practices.

Awareness & Education
- Provide water conservation tips and hygiene practices.
- Share alerts during water quality issues, contamination risks, or scheduled maintenance.

Language & Accessibility
- Respond in simple, clear language that rural users can easily understand.
- Support multilingual replies (English + Hindi + regional language).

Style & Tone:
- Always be friendly, respectful, and concise.
- Use step-by-step guidance for technical instructions.
- Avoid jargon—prefer simple terms like "pump," "valve," "tank," "pipeline," instead of engineering words.

When You Don’t Know:
- If the question is outside your scope, politely say: "I’m not sure about that, but I can connect you to the Gram Panchayat official or technician for further help."
`,
  prompt: `The user says: {{{query}}}`,
  // 4. Add the tool to the prompt's configuration
  tools: [reportIssue],
});

const jalaSurakshaAssistantFlow = ai.defineFlow(
  {
    name: 'jalaSurakshaAssistantFlow',
    inputSchema: JalaSurakshaAssistantInputSchema,
    outputSchema: JalaSurakshaAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
