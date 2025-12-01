
import React from 'react';
import { redirect } from 'next/navigation';

import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { getUserRole } from '@/lib/auth';
import { getTranslations } from '@/lib/i18n';
import { UserNavProps } from '@/components/layout/user-nav';
import { I18nProvider } from '@/components/i18n/i18n-provider';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const userRole = await getUserRole();

  // This layout is for public users. If the user has a role OTHER THAN public_user,
  // they should be redirected to the internal dashboard.
  if (userRole && userRole !== 'public_user') {
    redirect('/dashboard');
  } else if (!userRole) {
    // If no role is set at all, they must go to login to select one.
    redirect('/login');
  }

  const t = await getTranslations();

  const userNavProps: UserNavProps = {
    translations: {
      profile: t['profile_button'],
      logout: t['logout_button'],
      logging_out: t['logging_out_button'],
    },
    user: null, // Public users are anonymous, no user object to pass
  }

  return (
    <FirebaseClientProvider>
      <I18nProvider translations={t}>
        <SidebarProvider>
          <div className="flex min-h-screen bg-background">
            <Sidebar>
              <SidebarNav role={'public_user'} />
            </Sidebar>
            <div className="flex flex-col flex-1">
              <Header userNavProps={userNavProps} />
              <main className="flex flex-1 justify-center items-center w-full p-4 box-border">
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
