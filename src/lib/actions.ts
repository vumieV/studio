'use server';

import { generateTailoredResumeContent } from '@/ai/flows/generate-tailored-resume-content';
import { incorporateEssentialKeywords } from '@/ai/flows/incorporate-essential-keywords';
import { matchJobDescriptionToProfile } from '@/ai/flows/match-job-description-to-profile';
import type { ProfileData } from './types';

function profileDataToString(profile: ProfileData): string {
  let careerData = `
# Personal Summary
${profile.personal.summary}

# Work Experience
${profile.experience.map(exp => `
## ${exp.jobTitle} at ${exp.company} (${exp.startDate} - ${exp.endDate})
${(exp.responsibilities || []).map(r => `- ${r}`).join('\n')}
`).join('\n')}

# Education
${profile.education.map(edu => `
## ${edu.degree} in ${edu.fieldOfStudy}, ${edu.institution} (${edu.startDate} - ${edu.endDate})
`).join('\n')}

# Skills
${profile.skills.map(skill => `- ${skill.name}`).join(', ')}
`;
  return careerData;
}

export async function generateResumeAction(profile: ProfileData) {
  try {
    const careerData = profileDataToString(profile);
    const result = await generateTailoredResumeContent({ careerData });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate resume content.' };
  }
}

export async function optimizeKeywordsAction(
  resumeContent: string,
  targetIndustry: string,
  jobDescription?: string
) {
  try {
    const result = await incorporateEssentialKeywords({
      resumeContent,
      targetIndustry,
      jobDescription,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to optimize keywords.' };
  }
}

export async function matchJobDescriptionAction(
  profile: ProfileData,
  jobDescription: string
) {
  try {
    const userProfile = profileDataToString(profile);
    const result = await matchJobDescriptionToProfile({
      jobDescription,
      userProfile,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to match job description.' };
  }
}
