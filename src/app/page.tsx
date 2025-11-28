import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, PlusCircle, Star } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-4">Welcome to ResuMaster</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your AI-powered assistant for crafting the perfect resume. Get started below or explore your saved documents.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary rounded-lg">
                  <PlusCircle className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle>Create a New Resume</CardTitle>
                  <CardDescription>Start from scratch or use our AI to generate content.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Link href="/new-resume" className="w-full">
                <Button className="w-full">
                  Start Building
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary rounded-lg">
                  <FileText className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <CardTitle>View Saved Resumes</CardTitle>
                  <CardDescription>Access and edit your previously created resumes.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Link href="/saved-resumes" className="w-full">
                <Button variant="secondary" className="w-full">
                  Go to Saved Resumes
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-4">Why ResuMaster?</h3>
            <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="p-6 bg-card rounded-lg border">
                    <Star className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">AI-Powered Content</h4>
                    <p className="text-sm text-muted-foreground">Generate professional summaries and bullet points in seconds.</p>
                </div>
                <div className="p-6 bg-card rounded-lg border">
                    <Star className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">ATS-Friendly Templates</h4>
                    <p className="text-sm text-muted-foreground">Choose from templates designed to pass through applicant tracking systems.</p>
                </div>
                 <div className="p-6 bg-card rounded-lg border">
                    <Star className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">Keyword Optimization</h4>
                    <p className="text-sm text-muted-foreground">Tailor your resume to specific jobs by incorporating essential keywords.</p>
                </div>
            </div>
        </div>

      </div>
    </main>
  );
}
