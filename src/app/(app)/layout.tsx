import React from 'react';
import { redirect } from 'next/navigation';

import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { getUserRole } from '@/lib/auth';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const userRole = await getUserRole();

  if (!userRole) {
    redirect('/login');
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarNav role={userRole} />
        </Sidebar>
        <div className="flex flex-col flex-1">
          <Header />
          <main className="flex flex-1 justify-center items-center w-full p-4 box-border">
            <div className="w-full h-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
