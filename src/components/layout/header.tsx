
'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav, UserNavProps } from '@/components/layout/user-nav';
import { usePathname } from 'next/navigation';
import { allNavItems } from '@/lib/roles';
import { Bell } from 'lucide-react';
import { Button } from '../ui/button';
import { useI18n } from '@/components/i18n/i18n-provider';

export function Header({ userNavProps }: { userNavProps: UserNavProps }) {
  const pathname = usePathname();
  const translations = useI18n();
  const navItem = allNavItems.find((item) => item.path === pathname);
  const pageTitle = navItem ? translations[navItem.translationKey] || navItem.title : 'Dashboard';
  
  return (
    <header className="sticky top-0 z-10 flex h-16 w-full items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <h1 className="text-xl font-semibold font-headline">{pageTitle}</h1>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5"/>
            <span className="sr-only">{translations['notifications_button']}</span>
        </Button>
        <UserNav {...userNavProps} />
      </div>
    </header>
  );
}
