import { FileText } from 'lucide-react';
import { SidebarTrigger } from '../ui/sidebar';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="md:hidden"/>
        <h1 className="text-xl font-semibold tracking-tighter text-foreground">
          New Resume
        </h1>
      </div>
    </header>
  );
}
