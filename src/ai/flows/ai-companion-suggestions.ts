'use server';

/**
 * @fileOverview This file contains the AI companion suggestions flow.
 *
 * - aiCompanionSuggestions - A function that takes mood entries as input and returns personalized suggestions.
 * - AICompanionSuggestionsInput - The input type for the aiCompanionSuggestions function.
 * - AICompanionSuggestionsOutput - The return type for the aiCompanionSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICompanionSuggestionsInputSchema = z.object({
  moodEntries: z
    .string()
    .describe(
      'A string containing the user\'s mood entries. Each entry should include the date and mood description.'
    ),
});

export type AICompanionSuggestionsInput = z.infer<
  typeof AICompanionSuggestionsInputSchema
>;

const AICompanionSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('Personalized suggestions based on the user\'s mood entries.'),
});

export type AICompanionSuggestionsOutput = z.infer<
  typeof AICompanionSuggestionsOutputSchema
>;

export async function aiCompanionSuggestions(
  input: AICompanionSuggestionsInput
): Promise<AICompanionSuggestionsOutput> {
  return aiCompanionSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCompanionSuggestionsPrompt',
  input: {schema: AICompanionSuggestionsInputSchema},
  output: {schema: AICompanionSuggestionsOutputSchema},
  prompt: `You are a mental well-being companion that provides personalized suggestions based on the user's mood entries.

  Mood Entries:
  {{moodEntries}}

  Based on these mood entries, provide helpful and supportive suggestions to improve the user's mental well-being. Be specific and actionable.
  Give some concrete steps the user can take.
  Limit your response to 200 words.
  `,
});

const aiCompanionSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiCompanionSuggestionsFlow',
    inputSchema: AICompanionSuggestionsInputSchema,
    outputSchema: AICompanionSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
