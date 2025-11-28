'use client';

import { usePathname } from 'next/navigation';
import { Sidebar, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarContent } from '../ui/sidebar';
import { FileText, Home, FilePlus, FolderClock } from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/new-resume', label: 'New Resume', icon: FilePlus },
  { href: '/saved-resumes', label: 'Saved Resumes', icon: FolderClock },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
        <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
                <div className="p-2 bg-sidebar-primary rounded-lg">
                    <FileText className="h-6 w-6 text-sidebar-primary-foreground" />
                </div>
                <div className="group-data-[collapsible=icon]:hidden">
                    <h1 className="text-xl font-bold text-sidebar-foreground">ResuMaster</h1>
                </div>
            </div>
        </SidebarHeader>
        <SidebarContent>
            <SidebarMenu>
                {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                        <Link href={item.href}>
                            <item.icon />
                            <span>{item.label}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarContent>
    </Sidebar>
  );
}
