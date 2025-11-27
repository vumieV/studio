'use server';

/**
 * @fileOverview This file defines a Genkit flow that matches a job description to a user profile,
 * highlighting the most relevant information for tailoring a resume.
 *
 * @exports matchJobDescriptionToProfile - An asynchronous function that takes a job description and user profile as input and returns a highlighted match.
 * @exports MatchJobDescriptionToProfileInput - The input type for the matchJobDescriptionToProfile function.
 * @exports MatchJobDescriptionToProfileOutput - The output type for the matchJobDescriptionToProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchJobDescriptionToProfileInputSchema = z.object({
  jobDescription: z.string().describe('The job description to analyze.'),
  userProfile: z.string().describe('The user profile to match against the job description.'),
});

export type MatchJobDescriptionToProfileInput = z.infer<typeof MatchJobDescriptionToProfileInputSchema>;

const MatchJobDescriptionToProfileOutputSchema = z.object({
  highlightedMatches: z
    .string()
    .describe(
      'A summary of the most relevant information from the user profile that matches the job description, highlighting key skills and experiences.'
    ),
});

export type MatchJobDescriptionToProfileOutput = z.infer<typeof MatchJobDescriptionToProfileOutputSchema>;

export async function matchJobDescriptionToProfile(
  input: MatchJobDescriptionToProfileInput
): Promise<MatchJobDescriptionToProfileOutput> {
  return matchJobDescriptionToProfileFlow(input);
}

const matchJobDescriptionToProfilePrompt = ai.definePrompt({
  name: 'matchJobDescriptionToProfilePrompt',
  input: {schema: MatchJobDescriptionToProfileInputSchema},
  output: {schema: MatchJobDescriptionToProfileOutputSchema},
  prompt: `You are an expert resume and job application advisor.

You will be provided a job description and a user profile.

Analyze the job description and identify the key skills, experiences, and qualifications the employer is seeking.

Then, review the user profile and highlight the sections that are most relevant to the job description.

Focus on providing specific examples and quantifiable achievements from the user profile that demonstrate the user's suitability for the role.

Job Description: {{{jobDescription}}}

User Profile: {{{userProfile}}}

Output the most relevant information from the user profile that matches the job description, highlighting key skills and experiences. Be concise and make every word count.
`,
});

const matchJobDescriptionToProfileFlow = ai.defineFlow(
  {
    name: 'matchJobDescriptionToProfileFlow',
    inputSchema: MatchJobDescriptionToProfileInputSchema,
    outputSchema: MatchJobDescriptionToProfileOutputSchema,
  },
  async input => {
    const {output} = await matchJobDescriptionToProfilePrompt(input);
    return output!;
  }
);
