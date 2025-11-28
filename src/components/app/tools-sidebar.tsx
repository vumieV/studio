'use client';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { ProfileForm } from './profile-form';
import type { ProfileData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Gem, KeyRound, LayoutTemplate, ScanSearch, Download, Loader2, Palette } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';

const colorPresets = {
    'Indigo': '231 48% 48%', // Default
    'Violet': '252 54% 44%', // Accent
    'Blue': '221 83% 53%',
    'Teal': '173 58% 39%',
    'Red': '0 72% 51%',
    'Orange': '25 95% 53%',
};

interface ToolsSidebarProps {
    profile: ProfileData;
    onProfileChange: (data: ProfileData) => void;
    onGenerate: () => void;
    onOptimize: (industry: string, jobDesc: string) => void;
    onMatch: (jobDesc: string) => void;
    onExport: (format: 'html' | 'pdf') => void;
    setSelectedTemplate: Dispatch<SetStateAction<string>>;
    primaryColor: string;
    setPrimaryColor: Dispatch<SetStateAction<string>>;
    isGenerating: boolean;
    isOptimizing: boolean;
    isMatching: boolean;
    isExporting: boolean;
    jobMatchAnalysis: string | null;
    jobDescToMatch: string;
    setJobDescToMatch: Dispatch<SetStateAction<string>>;
    industryToOptimize: string;
    setIndustryToOptimize: Dispatch<SetStateAction<string>>;
    jobDescToOptimize: string;
    setJobDescToOptimize: Dispatch<SetStateAction<string>>;
}

export function ToolsSidebar({
    profile,
    onProfileChange,
    onGenerate,
    onOptimize,
    onMatch,
    onExport,
    setSelectedTemplate,
    primaryColor,
    setPrimaryColor,
    isGenerating,
    isOptimizing,
    isMatching,
    isExporting,
    jobMatchAnalysis,
    jobDescToMatch,
    setJobDescToMatch,
    industryToOptimize,
    setIndustryToOptimize,
    jobDescToOptimize,
    setJobDescToOptimize,
}: ToolsSidebarProps) {
    const CustomAccordionTrigger = ({ children }: { children: React.ReactNode }) => (
        <AccordionTrigger className="p-4 hover:no-underline">
            <div className="flex items-center gap-3 text-left">
                {children}
            </div>
        </AccordionTrigger>
    );

    return (
        <div className="space-y-4 p-2 sm:p-4">
            <Card>
                <CardHeader className="p-4">
                    <CardTitle>Profile Builder</CardTitle>
                    <CardDescription>Fill in your details to build your resume.</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                    <ProfileForm initialData={profile} onProfileChange={onProfileChange} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="p-4">
                    <CardTitle>AI Actions</CardTitle>
                    <CardDescription>Use AI to enhance your resume.</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                    <Button onClick={onGenerate} disabled={isGenerating} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Generate AI Summary & Content
                    </Button>
                </CardContent>
            </Card>

            <Accordion type="multiple" className="w-full space-y-4">
                <Card>
                    <AccordionItem value="matcher" className="border-b-0">
                        <CustomAccordionTrigger>
                            <Gem size={24} className="text-primary" />
                            <div>
                                <h3 className="font-semibold">Job Description Matcher</h3>
                                <p className="text-sm text-muted-foreground font-normal">Find your profile's best fit for a job.</p>
                            </div>
                        </CustomAccordionTrigger>
                        <AccordionContent className="p-4 pt-0">
                            <div className="space-y-4">
                                <Textarea
                                    placeholder="Paste job description here..."
                                    rows={8}
                                    value={jobDescToMatch}
                                    onChange={(e) => setJobDescToMatch(e.target.value)}
                                />
                                <Button onClick={() => onMatch(jobDescToMatch)} disabled={isMatching || !jobDescToMatch} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                                    {isMatching && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Match with Profile
                                </Button>
                                {jobMatchAnalysis && (
                                    <Card className="bg-secondary p-4 mt-4">
                                        <CardTitle className="text-base mb-2">Analysis Result</CardTitle>
                                        <CardDescription className="text-sm text-secondary-foreground whitespace-pre-wrap">{jobMatchAnalysis}</CardDescription>
                                    </Card>
                                )}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Card>

                <Card>
                    <AccordionItem value="optimizer" className="border-b-0">
                        <CustomAccordionTrigger>
                            <KeyRound size={24} className="text-primary" />
                            <div>
                                <h3 className="font-semibold">Keyword Optimizer</h3>
                                <p className="text-sm text-muted-foreground font-normal">Incorporate essential keywords.</p>
                            </div>
                        </CustomAccordionTrigger>
                        <AccordionContent className="p-4 pt-0">
                            <div className="space-y-4">
                                <div>
                                    <Label htmlFor="industry" className="text-sm font-medium">Target Industry</Label>
                                    <Input id="industry" placeholder="e.g., Software Engineering" value={industryToOptimize} onChange={e => setIndustryToOptimize(e.target.value)} />
                                </div>
                                <div>
                                    <Label htmlFor="job-desc-optimize" className="text-sm font-medium">Job Description (Optional)</Label>
                                    <Textarea id="job-desc-optimize" placeholder="Paste job description here..." rows={6} value={jobDescToOptimize} onChange={e => setJobDescToOptimize(e.target.value)} />
                                </div>
                                <Button onClick={() => onOptimize(industryToOptimize, jobDescToOptimize)} disabled={isOptimizing || !industryToOptimize} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                                    {isOptimizing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Optimize Content
                                </Button>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Card>

                <Card>
                    <AccordionItem value="ats-checker" className="border-b-0">
                        <CustomAccordionTrigger>
                            <ScanSearch size={24} className="text-primary" />
                            <div>
                                <h3 className="font-semibold">ATS Compatibility Tips</h3>
                                <p className="text-sm text-muted-foreground font-normal">Check if your resume is ATS-friendly.</p>
                            </div>
                        </CustomAccordionTrigger>
                        <AccordionContent className="p-4 pt-0 text-sm text-muted-foreground">
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Use a clean, single-column layout.</li>
                                <li>Choose standard, readable fonts (e.g., Inter, Arial).</li>
                                <li>Include keywords from the job description naturally.</li>
                                <li>Use standard section headings (e.g., "Work Experience").</li>
                                <li>Avoid tables, columns, images, or graphics.</li>
                                <li>Save and send your resume as a PDF or DOCX file.</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                </Card>
            </Accordion>
            
            <Card>
                <CardHeader className="p-4">
                    <div className="flex items-center gap-3">
                        <LayoutTemplate size={24} className="text-primary" />
                        <div>
                            <h3 className="font-semibold">Template Selection</h3>
                            <p className="text-sm text-muted-foreground font-normal">Choose a layout for your resume.</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                    <RadioGroup defaultValue="classic" onValueChange={setSelectedTemplate} className="space-y-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="classic" id="t-classic" /><Label htmlFor="t-classic">Classic</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="modern" id="t-modern" /><Label htmlFor="t-modern">Modern</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="creative" id="t-creative" /><Label htmlFor="t-creative">Creative</Label></div>
                    </RadioGroup>
                </CardContent>
            </Card>

             <Card>
                <CardHeader className="p-4">
                    <div className="flex items-center gap-3">
                        <Palette size={24} className="text-primary" />
                        <div>
                            <h3 className="font-semibold">Color Scheme</h3>
                            <p className="text-sm text-muted-foreground font-normal">Pick a primary color.</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                    <div className="flex flex-wrap gap-3">
                        {Object.entries(colorPresets).map(([name, hsl]) => (
                            <button
                                key={name}
                                title={name}
                                onClick={() => setPrimaryColor(hsl)}
                                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${primaryColor === hsl ? 'border-ring' : 'border-transparent'}`}
                                style={{ backgroundColor: `hsl(${hsl})` }}
                            />
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="p-4">
                     <div className="flex items-center gap-3">
                        <Download size={24} className="text-primary" />
                        <div>
                            <h3 className="font-semibold">Export Options</h3>
                             <p className="text-sm text-muted-foreground font-normal">Download your finished resume.</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex gap-2 p-4 pt-0">
                    <Button variant="outline" className="flex-1" onClick={() => onExport('pdf')} disabled={isExporting}>
                        {isExporting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        PDF
                    </Button>
                    <Button variant="outline" className="flex-1" onClick={() => alert('DOCX export coming soon!')}>DOCX</Button>
                    <Button variant="outline" className="flex-1" onClick={() => onExport('html')}>HTML</Button>
                </CardContent>
            </Card>
        </div>
    );
}
