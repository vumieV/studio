'use client';

import { useState, useRef } from 'react';
import type { ProfileData } from '@/lib/types';
import { generateResumeAction, optimizeKeywordsAction, matchJobDescriptionAction } from '@/lib/actions';
import { SidebarProvider, Sidebar, SidebarInset, SidebarContent, SidebarTrigger } from '@/components/ui/sidebar';
import { Header } from '@/components/app/header';
import { ToolsSidebar } from '@/components/app/tools-sidebar';
import { ResumePreview } from '@/components/app/resume-preview';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

const initialProfile: ProfileData = {
  personal: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '123-456-7890',
    address: 'Anytown, USA',
    linkedin: 'https://linkedin.com/in/johndoe',
    website: 'https://johndoe.dev',
    summary: 'A passionate software developer with 5+ years of experience in building web applications using modern JavaScript frameworks. Proven ability to lead projects and mentor junior developers. Seeking to leverage my skills to build innovative solutions.',
  },
  experience: [
    { id: '1', jobTitle: 'Senior Software Engineer', company: 'Innovatech Solutions', location: 'Metropolis', startDate: 'Jan 2020', endDate: 'Present', responsibilities: ['Led the development of a new client-facing dashboard using React and Next.js, resulting in a 20% increase in user engagement.', 'Architected and implemented a scalable microservices backend with Node.js and Express.', 'Mentored and coached a team of 3 junior developers.'] },
    { id: '2', jobTitle: 'Software Developer', company: 'Data Systems Inc.', location: 'Metropolis', startDate: 'Jun 2017', endDate: 'Dec 2019', responsibilities: ['Developed and maintained features for a large-scale enterprise CRM system.', 'Collaborated with cross-functional teams to define and ship new features.', 'Improved application performance by 15% through code optimization and database query tuning.'] },
  ],
  education: [
    { id: '1', institution: 'State University', degree: 'Bachelor of Science', fieldOfStudy: 'Computer Science', startDate: 'Aug 2013', endDate: 'May 2017' },
  ],
  skills: [
    { id: '1', name: 'React' },
    { id: '2', name: 'Next.js' },
    { id: '3', name: 'TypeScript' },
    { id: '4', name: 'Node.js' },
    { id: '5', name: 'SQL' },
    { id: '6', name: 'Cloud Services (AWS)' },
  ],
};

export default function Home() {
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [resumeContent, setResumeContent] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [jobMatchAnalysis, setJobMatchAnalysis] = useState<string | null>(null);

  const [jobDescToMatch, setJobDescToMatch] = useState('');
  const [industryToOptimize, setIndustryToOptimize] = useState('');
  const [jobDescToOptimize, setJobDescToOptimize] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isMatching, setIsMatching] = useState(false);

  const { toast } = useToast();
  const resumePreviewRef = useRef<HTMLDivElement>(null);

  const handleProfileChange = (data: ProfileData) => {
    setProfile(data);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    const result = await generateResumeAction(profile);
    if (result.success && result.data) {
      setResumeContent(result.data.resumeContent);
      toast({ title: 'Success', description: 'Resume content generated.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setIsGenerating(false);
  };

  const handleOptimize = async (industry: string, jobDesc: string) => {
    const content = resumeContent || ''; // Or generate a string from profile if null
    if (!content) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please generate resume content first.' });
        return;
    }
    setIsOptimizing(true);
    const result = await optimizeKeywordsAction(content, industry, jobDesc);
    if (result.success && result.data) {
      setResumeContent(result.data.optimizedResumeContent);
      toast({ title: 'Success', description: 'Resume content optimized.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setIsOptimizing(false);
  };

  const handleMatch = async (jobDesc: string) => {
    setIsMatching(true);
    setJobMatchAnalysis(null);
    const result = await matchJobDescriptionAction(profile, jobDesc);
    if (result.success && result.data) {
      setJobMatchAnalysis(result.data.highlightedMatches);
      toast({ title: 'Success', description: 'Profile matched with job description.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setIsMatching(false);
  };

  const handleExport = (format: 'html') => {
    if (format === 'html' && resumePreviewRef.current) {
        const content = resumePreviewRef.current.innerHTML;
        const blob = new Blob([`<html><head><link href="https://rsms.me/inter/inter.css" rel="stylesheet"><style>body{font-family: "Inter", sans-serif;}</style></head><body>${content}</body></html>`], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'resume.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast({ title: 'Success', description: 'HTML file downloaded.' });
    }
  };

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="bg-sidebar">
        <ScrollArea className="h-full">
            <SidebarContent>
                <ToolsSidebar 
                    profile={profile}
                    onProfileChange={handleProfileChange}
                    onGenerate={handleGenerate}
                    onOptimize={handleOptimize}
                    onMatch={handleMatch}
                    onExport={handleExport}
                    setSelectedTemplate={setSelectedTemplate}
                    isGenerating={isGenerating}
                    isOptimizing={isOptimizing}
                    isMatching={isMatching}
                    jobMatchAnalysis={jobMatchAnalysis}
                    jobDescToMatch={jobDescToMatch}
                    setJobDescToMatch={setJobDescToMatch}
                    industryToOptimize={industryToOptimize}
                    setIndustryToOptimize={setIndustryToOptimize}
                    jobDescToOptimize={jobDescToOptimize}
                    setJobDescToOptimize={setJobDescToOptimize}
                />
            </SidebarContent>
        </ScrollArea>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <Header />
        <main className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="md:hidden"/>
                <h2 className="text-xl font-semibold">Resume Preview</h2>
            </div>
            <ResumePreview 
                profile={profile} 
                resumeContent={resumeContent} 
                templateId={selectedTemplate}
                forwardedRef={resumePreviewRef}
            />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
