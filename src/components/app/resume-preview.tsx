'use client';
import type { ProfileData } from '@/lib/types';
import { Mail, Phone, Linkedin, Globe, MapPin } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import React from 'react';

interface ResumePreviewProps {
  profile: ProfileData;
  resumeContent: string | null;
  templateId: string;
  primaryColor: string;
  forwardedRef: React.Ref<HTMLDivElement>;
}

const TemplateClassic = ({ profile, resumeContent }: { profile: ProfileData, resumeContent: string | null }) => (
  <div className="p-8 bg-white text-gray-800 font-light" style={{ fontFamily: "'Inter', sans-serif" }}>
    <header className="text-center mb-8">
      {profile.personal.profilePicture && (
        <div className="mb-4 inline-block">
          <Image src={profile.personal.profilePicture} alt="Profile" width={100} height={100} className="rounded-full object-cover" />
        </div>
      )}
      <h1 className="text-4xl font-bold text-primary mb-1">{profile.personal.fullName || "Your Name"}</h1>
      <div className="flex justify-center items-center flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {profile.personal.phone && <span className="flex items-center gap-1.5"><Phone size={12} /> {profile.personal.phone}</span>}
        {profile.personal.email && <span className="flex items-center gap-1.5"><Mail size={12} /> {profile.personal.email}</span>}
        {profile.personal.address && <span className="flex items-center gap-1.5"><MapPin size={12} /> {profile.personal.address}</span>}
        {profile.personal.linkedin && <a href={profile.personal.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Linkedin size={12} /> LinkedIn</a>}
        {profile.personal.website && <a href={profile.personal.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Globe size={12} /> Website</a>}
      </div>
    </header>

    {resumeContent ? (
        <div className="prose prose-sm max-w-none prose-headings:text-primary prose-headings:border-b-2 prose-headings:border-primary prose-headings:pb-1 prose-h2:text-xl prose-h3:text-base" dangerouslySetInnerHTML={{ __html: resumeContent.replace(/\n/g, '<br />') }} />
    ) : (
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold border-b-2 border-primary text-primary pb-1 mb-3">Professional Summary</h2>
          <p className="text-sm">{profile.personal.summary || 'Your professional summary will appear here. Fill out the form and use the AI to generate it!'}</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold border-b-2 border-primary text-primary pb-1 mb-3">Work Experience</h2>
          {profile.experience?.length > 0 ? profile.experience.map(exp => (
            <div key={exp.id} className="mb-4">
              <h3 className="font-bold text-base">{exp.jobTitle}</h3>
              <p className="italic text-sm text-muted-foreground">{exp.company} | {exp.location} | {exp.startDate} - {exp.endDate}</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                {(exp.responsibilities || []).map((resp, i) => <li key={i}>{resp}</li>)}
              </ul>
            </div>
          )) : <p className="text-sm text-muted-foreground">Your work experience will be listed here.</p>}
        </section>

        <section>
          <h2 className="text-xl font-semibold border-b-2 border-primary text-primary pb-1 mb-3">Education</h2>
          {profile.education?.length > 0 ? profile.education.map(edu => (
            <div key={edu.id} className="mb-4">
              <h3 className="font-bold text-base">{edu.degree} in {edu.fieldOfStudy}</h3>
              <p className="italic text-sm text-muted-foreground">{edu.institution} | {edu.startDate} - {edu.endDate}</p>
            </div>
          )) : <p className="text-sm text-muted-foreground">Your education details will appear here.</p>}
        </section>

        <section>
          <h2 className="text-xl font-semibold border-b-2 border-primary text-primary pb-1 mb-3">Skills</h2>
          {profile.skills?.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile.skills.map(skill => <span key={skill.id} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-xs font-medium">{skill.name}</span>)}
            </div>
          ) : <p className="text-sm text-muted-foreground">Your skills will be shown here.</p>}
        </section>
      </div>
    )}
  </div>
);

const TemplateModern = ({ profile, resumeContent }: { profile: ProfileData, resumeContent: string | null }) => (
    <div className="p-8 bg-white text-gray-800" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="flex gap-8">
        <aside className="w-1/3 text-center">
            {profile.personal.profilePicture && (
                <div className="inline-block mb-4">
                    <Image src={profile.personal.profilePicture} alt="Profile" width={120} height={120} className="rounded-full object-cover" />
                </div>
            )}
            <h1 className="text-3xl font-bold text-primary mb-4">{profile.personal.fullName || "Your Name"}</h1>
            <div className="space-y-2 text-xs text-center">
                {profile.personal.phone && <span className="flex items-center justify-center gap-1.5"><Phone size={12} /> {profile.personal.phone}</span>}
                {profile.personal.email && <span className="flex items-center justify-center gap-1.5"><Mail size={12} /> {profile.personal.email}</span>}
                {profile.personal.address && <span className="flex items-center justify-center gap-1.5"><MapPin size={12} /> {profile.personal.address}</span>}
                {profile.personal.linkedin && <a href={profile.personal.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 hover:text-primary"><Linkedin size={12} /> LinkedIn</a>}
                {profile.personal.website && <a href={profile.personal.website} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 hover:text-primary"><Globe size={12} /> Website</a>}
            </div>
            <hr className="my-6 border-border" />
            <div>
                <h2 className="text-lg font-semibold text-primary mb-3">Skills</h2>
                {profile.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2 justify-center">
                    {profile.skills.map(skill => <span key={skill.id} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-xs font-medium">{skill.name}</span>)}
                </div>
                ) : <p className="text-sm text-muted-foreground">Your skills will be shown here.</p>}
            </div>
        </aside>
        <div className="w-2/3">
          {resumeContent ? (
            <div className="prose prose-sm max-w-none prose-headings:text-primary prose-h2:text-lg prose-h3:text-base" dangerouslySetInnerHTML={{ __html: resumeContent.replace(/\n/g, '<br />') }} />
          ) : (
            <div className="space-y-6">
              <section>
                <h2 className="text-lg font-semibold text-primary pb-1 mb-2">Professional Summary</h2>
                <p className="text-sm">{profile.personal.summary || 'Your professional summary will appear here.'}</p>
              </section>
              <section>
                <h2 className="text-lg font-semibold text-primary pb-1 mb-2">Work Experience</h2>
                {profile.experience?.length > 0 ? profile.experience.map(exp => (
                  <div key={exp.id} className="mb-4">
                    <h3 className="font-bold text-base">{exp.jobTitle}</h3>
                    <p className="italic text-sm text-muted-foreground">{exp.company} | {exp.location} | {exp.startDate} - {exp.endDate}</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                      {(exp.responsibilities || []).map((resp, i) => <li key={i}>{resp}</li>)}
                    </ul>
                  </div>
                )) : <p className="text-sm text-muted-foreground">Your work experience will be listed here.</p>}
              </section>
              <section>
                <h2 className="text-lg font-semibold text-primary pb-1 mb-2">Education</h2>
                {profile.education?.length > 0 ? profile.education.map(edu => (
                  <div key={edu.id} className="mb-4">
                    <h3 className="font-bold text-base">{edu.degree} in {edu.fieldOfStudy}</h3>
                    <p className="italic text-sm text-muted-foreground">{edu.institution} | {edu.startDate} - {edu.endDate}</p>
                  </div>
                )) : <p className="text-sm text-muted-foreground">Your education details will appear here.</p>}
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
);

const TemplateCreative = ({ profile, resumeContent }: { profile: ProfileData, resumeContent: string | null }) => (
    <div className="p-8 bg-white text-gray-800" style={{ fontFamily: "'Inter', sans-serif" }}>
        <header className="bg-accent text-accent-foreground p-8 rounded-t-lg -m-8 mb-8 flex items-center gap-8">
            {profile.personal.profilePicture && (
                <div className="flex-shrink-0">
                    <Image src={profile.personal.profilePicture} alt="Profile" width={120} height={120} className="rounded-full object-cover border-4 border-white" />
                </div>
            )}
            <div>
                <h1 className="text-4xl font-bold mb-1">{profile.personal.fullName || "Your Name"}</h1>
                <p className="text-lg text-accent-foreground/80">Software Developer</p>
            </div>
        </header>

        <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2">
                {resumeContent ? (
                     <div className="prose prose-sm max-w-none prose-headings:text-primary prose-headings:border-b prose-headings:border-border prose-headings:pb-1 prose-h2:text-xl prose-h3:text-base" dangerouslySetInnerHTML={{ __html: resumeContent.replace(/\n/g, '<br />') }} />
                ) : (
                    <div className="space-y-6">
                        <section>
                          <h2 className="text-xl font-semibold border-b border-border text-primary pb-1 mb-3">Professional Summary</h2>
                          <p className="text-sm">{profile.personal.summary || 'Your professional summary will appear here.'}</p>
                        </section>
                        <section>
                          <h2 className="text-xl font-semibold border-b border-border text-primary pb-1 mb-3">Work Experience</h2>
                          {profile.experience?.length > 0 ? profile.experience.map(exp => (
                            <div key={exp.id} className="mb-4">
                              <h3 className="font-bold text-base">{exp.jobTitle}</h3>
                              <p className="italic text-sm text-muted-foreground">{exp.company} | {exp.location} | {exp.startDate} - {exp.endDate}</p>
                              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                {(exp.responsibilities || []).map((resp, i) => <li key={i}>{resp}</li>)}
                              </ul>
                            </div>
                          )) : <p className="text-sm text-muted-foreground">Your work experience will be listed here.</p>}
                        </section>
                    </div>
                )}
            </div>
            <div className="col-span-1 space-y-6">
                <section>
                    <h2 className="text-lg font-semibold text-primary pb-1 mb-3">Contact</h2>
                     <div className="space-y-2 text-xs">
                        {profile.personal.phone && <span className="flex items-center gap-1.5"><Phone size={12} /> {profile.personal.phone}</span>}
                        {profile.personal.email && <span className="flex items-center gap-1.5"><Mail size={12} /> {profile.personal.email}</span>}
                        {profile.personal.address && <span className="flex items-center gap-1.5"><MapPin size={12} /> {profile.personal.address}</span>}
                        {profile.personal.linkedin && <a href={profile.personal.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Linkedin size={12} /> LinkedIn</a>}
                        {profile.personal.website && <a href={profile.personal.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Globe size={12} /> Website</a>}
                    </div>
                </section>
                 <section>
                    <h2 className="text-lg font-semibold text-primary pb-1 mb-3">Education</h2>
                    {profile.education?.length > 0 ? profile.education.map(edu => (
                        <div key={edu.id} className="mb-4">
                        <h3 className="font-bold text-base">{edu.degree}</h3>
                        <p className="text-sm">{edu.fieldOfStudy}</p>
                        <p className="italic text-xs text-muted-foreground">{edu.institution}</p>
                        <p className="italic text-xs text-muted-foreground">{edu.startDate} - {edu.endDate}</p>
                        </div>
                    )) : <p className="text-sm text-muted-foreground">Your education details will appear here.</p>}
                </section>
                 <section>
                    <h2 className="text-lg font-semibold text-primary pb-1 mb-3">Skills</h2>
                    {profile.skills?.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                        {profile.skills.map(skill => <span key={skill.id} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-xs font-medium">{skill.name}</span>)}
                        </div>
                    ) : <p className="text-sm text-muted-foreground">Your skills will be shown here.</p>}
                </section>
            </div>
        </div>
    </div>
);


const templates: { [key: string]: React.FC<any> } = {
  classic: TemplateClassic,
  modern: TemplateModern,
  creative: TemplateCreative,
};

export function ResumePreview({ profile, resumeContent, templateId, primaryColor, forwardedRef }: ResumePreviewProps) {
  const SelectedTemplate = templates[templateId] || TemplateClassic;

  const resumeStyle = {
    '--primary': primaryColor,
  } as React.CSSProperties;


  return (
    <div className="bg-background shadow-lg rounded-lg overflow-auto flex-1">
        <div ref={forwardedRef} style={resumeStyle}>
            <SelectedTemplate profile={profile} resumeContent={resumeContent} />
        </div>
    </div>
  );
}
