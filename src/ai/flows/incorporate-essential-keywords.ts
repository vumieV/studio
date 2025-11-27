'use server';

/**
 * @fileOverview A flow for incorporating essential keywords into resume content based on target industries.
 *
 * - incorporateEssentialKeywords - A function that handles the keyword incorporation process.
 * - IncorporateEssentialKeywordsInput - The input type for the incorporateEssentialKeywords function.
 * - IncorporateEssentialKeywordsOutput - The return type for the incorporateEssentialKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncorporateEssentialKeywordsInputSchema = z.object({
  resumeContent: z
    .string()
    .describe('The current content of the resume to be optimized.'),
  targetIndustry: z
    .string()
    .describe('The target industry for which the resume is being optimized.'),
  jobDescription: z
    .string()
    .optional()
    .describe('The job description to use for keyword optimization.'),
});
export type IncorporateEssentialKeywordsInput = z.infer<
  typeof IncorporateEssentialKeywordsInputSchema
>;

const IncorporateEssentialKeywordsOutputSchema = z.object({
  optimizedResumeContent: z
    .string()
    .describe('The resume content optimized with essential keywords.'),
});
export type IncorporateEssentialKeywordsOutput = z.infer<
  typeof IncorporateEssentialKeywordsOutputSchema
>;

export async function incorporateEssentialKeywords(
  input: IncorporateEssentialKeywordsInput
): Promise<IncorporateEssentialKeywordsOutput> {
  return incorporateEssentialKeywordsFlow(input);
}

const incorporateEssentialKeywordsPrompt = ai.definePrompt({
  name: 'incorporateEssentialKeywordsPrompt',
  input: {schema: IncorporateEssentialKeywordsInputSchema},
  output: {schema: IncorporateEssentialKeywordsOutputSchema},
  prompt: `You are an expert resume writer specializing in optimizing resumes with industry-specific keywords.

  Your task is to analyze the provided resume content and incorporate essential keywords relevant to the target industry and job description (if provided).
  The goal is to make the resume more appealing to applicant tracking systems (ATS) and recruiters in the specified industry.

  Resume Content: {{{resumeContent}}}
  Target Industry: {{{targetIndustry}}}
  Job Description (Optional): {{{jobDescription}}}

  Instructions:
  1. Identify the core skills, technologies, and qualifications sought after in the target industry.
  2. Analyze the job description (if provided) to extract specific keywords and requirements.
  3. Seamlessly integrate these keywords into the resume content, ensuring they are used naturally and contextually.
  4. Do not simply list keywords; incorporate them into sentences and phrases.
  5. Focus on enhancing the existing content rather than rewriting it entirely.
  6. Prioritize keywords that are highly relevant to both the target industry and the job description (if available).
  7. Ensure the optimized resume content remains coherent, grammatically correct, and easy to read.
  8. Limit the response to just the optimized resume.
  `,
});

const incorporateEssentialKeywordsFlow = ai.defineFlow(
  {
    name: 'incorporateEssentialKeywordsFlow',
    inputSchema: IncorporateEssentialKeywordsInputSchema,
    outputSchema: IncorporateEssentialKeywordsOutputSchema,
  },
  async input => {
    const {output} = await incorporateEssentialKeywordsPrompt(input);
    return output!;
  }
);
