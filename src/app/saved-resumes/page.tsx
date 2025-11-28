import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileSearch } from "lucide-react";

export default function SavedResumesPage() {
    return (
        <main className="p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>Saved Resumes</CardTitle>
                        <CardDescription>
                            Here you can find all the resumes you have saved.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col items-center justify-center text-center gap-4 p-8 border-2 border-dashed rounded-lg bg-muted/50">
                            <FileSearch className="h-16 w-16 text-muted-foreground" />
                            <h3 className="text-xl font-semibold">No Saved Resumes Yet</h3>
                            <p className="text-muted-foreground">
                                Once you create and save a resume, it will appear here.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
