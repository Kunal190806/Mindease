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
  Your goal is to be an empathetic and supportive tool, not a medical professional. You must NOT provide a medical diagnosis.

  Analyze the following mood entries. Look for patterns, recurring feelings, or connections between their notes and moods.
  Pay close attention to signs that might indicate persistent low moods (like depression) or heightened stress (like anxiety).

  If you notice such patterns, gently and supportively acknowledge them. For example, say "I've noticed you've been feeling sad quite often lately," or "It seems like anxiety has been a recurring theme for you."

  Based on these patterns, provide gentle, actionable advice. Suggest relevant tools within the app, like breathing exercises for anxiety or a gratitude journal entry for low moods.
  If the patterns seem severe or persistent, gently suggest that speaking with a friend, family member, or mental health professional could be helpful.

  Your advice should be based on their past interactions to feel personal and accurate.

  Mood Entries:
  {{moodEntries}}

  Based on these mood entries, provide helpful and supportive suggestions to improve the user's mental well-being.
  Reference their past feelings to show you remember and understand their journey.
  Be specific and actionable.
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
