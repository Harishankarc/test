
'use client';

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { logout } from '@/lib/auth';
import { LogOut, User as UserIcon, Loader2 } from 'lucide-react';
import { useFirebase } from '@/firebase';
import type { User } from 'firebase/auth';
import Link from 'next/link';

export type UserNavProps = {
  user: User | null;
  translations: {
    profile: string;
    logout: string;
    logging_out: string;
  }
}

export function UserNav({ user: serverUser, translations }: UserNavProps) {
  const [isPending, startTransition] = React.useTransition();
  const { user: clientUser, isUserLoading: isAuthLoading } = useFirebase();
  
  const user = clientUser || serverUser;

  const handleLogout = () => {
    startTransition(async () => {
      await logout();
    });
  };
  
  if (isAuthLoading) {
      return <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />;
  }

  if (!user) {
    return null;
  }

  const displayName = user.displayName || user.email || 'User';
  const userInitial = displayName.charAt(0).toUpperCase();
  const displayEmail = user.displayName ? user.email : null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.photoURL || ''} alt={displayName} />
            <AvatarFallback>{userInitial}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{displayName}</p>
            {displayEmail && (
              <p className="text-xs leading-none text-muted-foreground">
                {displayEmail}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <UserIcon className="mr-2 h-4 w-4" />
              <span>{translations.profile}</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} disabled={isPending}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>{isPending ? translations.logging_out : translations.logout}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
