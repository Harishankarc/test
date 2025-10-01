'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter
} from '@/components/ui/sidebar';
import { getNavItemsForRole, type UserRole } from '@/lib/roles';
import { Logo } from '@/components/icons/logo';
import { Separator } from '../ui/separator';

type SidebarNavProps = {
  role: UserRole;
};

export function SidebarNav({ role }: SidebarNavProps) {
  const pathname = usePathname();
  const navItems = getNavItemsForRole(role);

  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 p-2">
            <Logo className="size-8 shrink-0 text-sidebar-primary" />
            <div className="flex flex-col">
                <p className="font-headline text-lg font-semibold text-sidebar-primary">JalSaathi</p>
                <p className="text-xs text-sidebar-foreground/70">Rural Water Supply</p>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.path}>
              <Link href={item.path} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.path}
                  tooltip={{
                    children: item.title,
                  }}
                >
                  <item.icon />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className='mt-auto'>
        <Separator className="my-2 bg-sidebar-border" />
        <div className="p-4 text-xs text-center text-sidebar-foreground/50">
          <p>&copy; {new Date().getFullYear()} JalSaathi</p>
        </div>
      </SidebarFooter>
    </>
  );
}
