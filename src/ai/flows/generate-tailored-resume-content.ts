'use server';
/**
 * @fileOverview Generates tailored resume content based on user-provided career data.
 *
 * - generateTailoredResumeContent - A function that generates the resume content.
 * - GenerateTailoredResumeContentInput - The input type for the generateTailoredResumeContent function.
 * - GenerateTailoredResumeContentOutput - The return type for the generateTailoredResumeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTailoredResumeContentInputSchema = z.object({
  careerData: z.string().describe('A comprehensive summary of the user\'s career history, skills, and education details.'),
});
export type GenerateTailoredResumeContentInput = z.infer<typeof GenerateTailoredResumeContentInputSchema>;

const GenerateTailoredResumeContentOutputSchema = z.object({
  resumeContent: z.string().describe('The generated resume content tailored to the user\'s career data.'),
});
export type GenerateTailoredResumeContentOutput = z.infer<typeof GenerateTailoredResumeContentOutputSchema>;

export async function generateTailoredResumeContent(input: GenerateTailoredResumeContentInput): Promise<GenerateTailoredResumeContentOutput> {
  return generateTailoredResumeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTailoredResumeContentPrompt',
  input: {schema: GenerateTailoredResumeContentInputSchema},
  output: {schema: GenerateTailoredResumeContentOutputSchema},
  prompt: `You are an expert resume writer. Use the following career data to generate tailored resume content. The resume content should be professional, well-structured, and highlight the user\'s key skills and experiences.\n\nCareer Data:\n{{{careerData}}}`,
});

const generateTailoredResumeContentFlow = ai.defineFlow(
  {
    name: 'generateTailoredResumeContentFlow',
    inputSchema: GenerateTailoredResumeContentInputSchema,
    outputSchema: GenerateTailoredResumeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
