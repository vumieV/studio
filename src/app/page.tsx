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
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const initialProfile: ProfileData = {
  personal: {
    fullName: 'Amahle Ngwenya',
    email: 'amahle.ngwenya@capaciti.org.za',
    phone: '+27 63 434 2824',
    address: 'Durban, SA',
    linkedin: 'https://linkedin.com/in/amahleN',
    website: 'https://AmahleN.dev',
    summary: 'A passionate software developer with 5+ years of experience in building web applications using modern JavaScript frameworks. Proven ability to lead projects and mentor junior developers. Seeking to leverage my skills to build innovative solutions.',
    profilePicture: null,
  },
  experience: [
    { id: '1', jobTitle: 'Junior Software Engineer', company: 'CAPACITI', location: 'Durban', startDate: 'Oct 2025', endDate: 'Present', responsibilities: ['Led the development of a new client-facing dashboard using React and Next.js, resulting in a 20% increase in user engagement.',] },
  
  ],
  education: [
    { id: '1', institution: 'Durban University of Technology', degree: 'Diploma in ICT', fieldOfStudy: 'Information Technology', startDate: 'Feb 2022', endDate: 'Nov 2024' },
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
  const [primaryColor, setPrimaryColor] = useState('231 48% 48%');

  const [jobDescToMatch, setJobDescToMatch] = useState('');
  const [industryToOptimize, setIndustryToOptimize] = useState('');
  const [jobDescToOptimize, setJobDescToOptimize] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isMatching, setIsMatching] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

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

  const handleExport = async (format: 'html' | 'pdf') => {
    if (!resumePreviewRef.current) {
        toast({ variant: 'destructive', title: 'Error', description: 'Resume preview is not available.' });
        return;
    }

    if (format === 'html') {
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
    } else if (format === 'pdf') {
        setIsExporting(true);
        try {
            const canvas = await html2canvas(resumePreviewRef.current, {
                scale: 2, // Higher scale for better quality
                useCORS: true,
                logging: false,
            });
            const imgData = canvas.toDataURL('image/png');
            
            // A4 dimensions in mm: 210 x 297
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / canvasHeight;
            
            let imgWidth = pdfWidth;
            let imgHeight = imgWidth / ratio;
            
            // If the image height is greater than the page height, scale it down.
            if (imgHeight > pdfHeight) {
                imgHeight = pdfHeight;
                imgWidth = imgHeight * ratio;
            }

            const x = (pdfWidth - imgWidth) / 2;
            const y = 0; // Start from top

            pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
            pdf.save('resume.pdf');
            toast({ title: 'Success', description: 'PDF file downloaded.' });

        } catch (error) {
            console.error('Error generating PDF:', error);
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to generate PDF.' });
        } finally {
            setIsExporting(false);
        }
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
                    primaryColor={primaryColor}
                    setPrimaryColor={setPrimaryColor}
                    isGenerating={isGenerating}
                    isOptimizing={isOptimizing}
                    isMatching={isMatching}
                    isExporting={isExporting}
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
                primaryColor={primaryColor}
                forwardedRef={resumePreviewRef}
            />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
