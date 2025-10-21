'use server';
/**
 * @fileOverview An AI snack recommendation agent.
 *
 * - recommendSnack - A function that handles the snack recommendation process.
 * - RecommendSnackInput - The input type for the recommendSnack function.
 * - RecommendSnackOutput - The return type for the recommendSnack function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSnackInputSchema = z.object({
  salty: z
    .boolean()
    .describe('Whether the user prefers salty snacks.'),
  sweet: z.boolean().describe('Whether the user prefers sweet snacks.'),
  crunchy: z.boolean().describe('Whether the user prefers crunchy snacks.'),
  healthy: z.boolean().describe('Whether the user prefers healthy snacks.'),
});
export type RecommendSnackInput = z.infer<typeof RecommendSnackInputSchema>;

const RecommendSnackOutputSchema = z.object({
  recommendation: z.string().describe('A snack recommendation based on the user preferences.'),
  description: z.string().describe('A short description of the recommended snack.'),
});
export type RecommendSnackOutput = z.infer<typeof RecommendSnackOutputSchema>;

export async function recommendSnack(input: RecommendSnackInput): Promise<RecommendSnackOutput> {
  return recommendSnackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSnackPrompt',
  input: {schema: RecommendSnackInputSchema},
  output: {schema: RecommendSnackOutputSchema},
  prompt: `You are a snack recommendation expert. Based on the user's preferences, recommend a snack.

  Preferences:
  Salty: {{salty}}
  Sweet: {{sweet}}
  Crunchy: {{crunchy}}
  Healthy: {{healthy}}

  Recommendation:`,
});

const recommendSnackFlow = ai.defineFlow(
  {
    name: 'recommendSnackFlow',
    inputSchema: RecommendSnackInputSchema,
    outputSchema: RecommendSnackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
