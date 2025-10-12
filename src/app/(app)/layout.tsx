
import React from 'react';
import { redirect } from 'next/navigation';

import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { getUserRole } from '@/lib/auth';
import { getTranslations } from '@/lib/i18n';
import { UserNavProps } from '@/components/layout/user-nav';
import { FirebaseClientProvider } from '@/firebase';
import { I18nProvider } from '@/components/i18n/i18n-provider';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const userRole = await getUserRole();

  if (!userRole || userRole === 'public_user') {
    // If no role is selected, or they are a public user, send to login.
    // The login page will redirect to the correct public/private area.
    redirect('/login');
  }

  const t = await getTranslations();

  const userNavProps: UserNavProps = {
    translations: {
      profile: t['profile_button'],
      logout: t['logout_button'],
      logging_out: t['logging_out_button'],
    }
  }

  return (
    <FirebaseClientProvider>
      <I18nProvider translations={t}>
        <SidebarProvider>
          <div className="flex min-h-screen bg-background">
            <Sidebar>
              <SidebarNav role={userRole} />
            </Sidebar>
            <div className="flex flex-col flex-1">
              <Header userNavProps={userNavProps} />
              <main className="flex flex-1 w-full box-border">
                <div className="w-full h-full">
                  {children}
                </div>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </I18nProvider>
    </FirebaseClientProvider>
  );
}
