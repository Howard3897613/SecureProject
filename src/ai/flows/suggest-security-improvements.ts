// src/ai/flows/suggest-security-improvements.ts
'use server';

/**
 * @fileOverview A flow to suggest security improvements for given code.
 *
 * - suggestSecurityImprovements - Analyzes code and suggests security improvements.
 * - SuggestSecurityImprovementsInput - The input type for the suggestSecurityImprovements function.
 * - SuggestSecurityImprovementsOutput - The return type for the suggestSecurityImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSecurityImprovementsInputSchema = z.object({
  code: z.string().describe('The code to analyze for security improvements.'),
  language: z.string().describe('The programming language of the code.'),
});
export type SuggestSecurityImprovementsInput = z.infer<
  typeof SuggestSecurityImprovementsInputSchema
>;

const SuggestSecurityImprovementsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('The security improvement suggestions for the given code.'),
});
export type SuggestSecurityImprovementsOutput = z.infer<
  typeof SuggestSecurityImprovementsOutputSchema
>;

export async function suggestSecurityImprovements(
  input: SuggestSecurityImprovementsInput
): Promise<SuggestSecurityImprovementsOutput> {
  return suggestSecurityImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSecurityImprovementsPrompt',
  input: {schema: SuggestSecurityImprovementsInputSchema},
  output: {schema: SuggestSecurityImprovementsOutputSchema},
  prompt: `You are a security expert. Analyze the following code and suggest potential security improvements based on common vulnerabilities and best practices.

  Code:
  ```{{{language}}}
  {{{code}}}
  ```

  Security Improvement Suggestions:`, // backticks prevent Handlebars from interpreting triple-brace syntax
});

const suggestSecurityImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestSecurityImprovementsFlow',
    inputSchema: SuggestSecurityImprovementsInputSchema,
    outputSchema: SuggestSecurityImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
