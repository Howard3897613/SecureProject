'use server';

/**
 * @fileOverview A flow to generate project documentation based on the project's file structure and code.
 *
 * - generateProjectDocumentation - A function that handles the generation of project documentation.
 * - GenerateProjectDocumentationInput - The input type for the generateProjectDocumentation function.
 * - GenerateProjectDocumentationOutput - The return type for the generateProjectDocumentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectDocumentationInputSchema = z.object({
  projectOverview: z.string().describe('The project overview.'),
  fileStructure: z.string().describe('The project file structure.'),
  securityDesign: z.string().describe('The security design of the project.'),
  backendSecurityDesigns: z.string().describe('The backend security designs implemented in the project.'),
  frontendSecurityDesigns: z.string().describe('The frontend security designs implemented in the project.'),
  potentialOptimizations: z.string().describe('Other potential optimizations for the project.'),
  databaseDesign: z.string().describe('The database design of the project.'),
});
export type GenerateProjectDocumentationInput = z.infer<typeof GenerateProjectDocumentationInputSchema>;

const GenerateProjectDocumentationOutputSchema = z.object({
  documentation: z.string().describe('The generated project documentation.'),
});
export type GenerateProjectDocumentationOutput = z.infer<typeof GenerateProjectDocumentationOutputSchema>;

export async function generateProjectDocumentation(input: GenerateProjectDocumentationInput): Promise<GenerateProjectDocumentationOutput> {
  return generateProjectDocumentationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectDocumentationPrompt',
  input: {schema: GenerateProjectDocumentationInputSchema},
  output: {schema: GenerateProjectDocumentationOutputSchema},
  prompt: `You are an AI assistant that generates comprehensive project documentation for software development projects.

  Based on the project overview, file structure, security designs (backend and frontend), potential optimizations, and database design provided below, generate well-structured and informative project documentation.

  Project Overview: {{{projectOverview}}}

  File Structure: {{{fileStructure}}}

  Security Design (Backend): {{{backendSecurityDesigns}}}

  Security Design (Frontend): {{{frontendSecurityDesigns}}}

  Potential Optimizations: {{{potentialOptimizations}}}

  Database Design: {{{databaseDesign}}}

  Documentation: `,
});

const generateProjectDocumentationFlow = ai.defineFlow(
  {
    name: 'generateProjectDocumentationFlow',
    inputSchema: GenerateProjectDocumentationInputSchema,
    outputSchema: GenerateProjectDocumentationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
