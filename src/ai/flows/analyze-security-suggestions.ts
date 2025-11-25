// src/ai/flows/analyze-security-suggestions.ts
'use server';

/**
 * @fileOverview Analyzes security suggestions using Genkit to provide detailed explanations.
 *
 * - analyzeSecuritySuggestions - Analyzes security suggestions and provides detailed explanations.
 * - AnalyzeSecuritySuggestionsInput - The input type for the analyzeSecuritySuggestions function.
 * - AnalyzeSecuritySuggestionsOutput - The return type for the analyzeSecuritySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSecuritySuggestionsInputSchema = z.object({
  suggestions: z
    .string()
    .describe('The security suggestions to be analyzed.'),
});
export type AnalyzeSecuritySuggestionsInput = z.infer<
  typeof AnalyzeSecuritySuggestionsInputSchema
>;

const AnalyzeSecuritySuggestionsOutputSchema = z.object({
  analysis: z
    .string()
    .describe('Detailed analysis and explanation of the security suggestions.'),
});
export type AnalyzeSecuritySuggestionsOutput = z.infer<
  typeof AnalyzeSecuritySuggestionsOutputSchema
>;

export async function analyzeSecuritySuggestions(
  input: AnalyzeSecuritySuggestionsInput
): Promise<AnalyzeSecuritySuggestionsOutput> {
  return analyzeSecuritySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSecuritySuggestionsPrompt',
  input: {schema: AnalyzeSecuritySuggestionsInputSchema},
  output: {schema: AnalyzeSecuritySuggestionsOutputSchema},
  prompt: `You are a security expert. Analyze the following security suggestions and provide a detailed explanation for each suggestion, including the potential risks and how to address them.\n\nSuggestions:\n{{{suggestions}}}`,
});

const analyzeSecuritySuggestionsFlow = ai.defineFlow(
  {
    name: 'analyzeSecuritySuggestionsFlow',
    inputSchema: AnalyzeSecuritySuggestionsInputSchema,
    outputSchema: AnalyzeSecuritySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
