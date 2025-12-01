
import React from 'react';
import { redirect } from 'next/navigation';

import { Sidebar, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { getUserRole } from '@/lib/auth';
import { getTranslations } from '@/lib/i18n';
import { UserNavProps } from '@/components/layout/user-nav';
import { I18nProvider } from '@/components/i18n/i18n-provider';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const userRole = await getUserRole();

  // This layout is for public users.
  // If no role is set, they must go to the login page to select one.
  if (!userRole) {
    redirect('/login');
  }

  // If a role IS set, but it's NOT 'public_user', send them to their own dashboard.
  if (userRole !== 'public_user') {
    redirect('/dashboard');
  }

  // If we've reached here, the user has the 'public_user' role and can see this layout.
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
        </SidebarProvider>
      </I18nProvider>
    </FirebaseClientProvider>
  );
}
