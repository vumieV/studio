import { FileText } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg shadow-md">
          <FileText className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold tracking-tighter text-foreground">
          ResuMaster
        </h1>
      </div>
    </header>
  );
}
