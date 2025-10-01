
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
import { LogOut, User } from 'lucide-react';
import { roles } from '@/lib/roles';

export type UserNavProps = {
  translations: {
    profile: string;
    logout: string;
    logging_out: string;
  }
}

export function UserNav({ translations }: UserNavProps) {
  const [isPending, startTransition] = React.useTransition();
  // In a real app, you'd get user data from a session context
  const [userRole, setUserRole] = React.useState('');
  const [userName, setUserName] = React.useState('User');

  React.useEffect(() => {
    // This is a hacky way to get the cookie on the client.
    // In a real app, use a context provider that gets it from the server layout.
    const roleCookie = document.cookie.split('; ').find(row => row.startsWith('jalsaathi_user_role='))?.split('=')[1] || '';
    
    if (roleCookie && (roleCookie in roles)) {
      const roleKey = roleCookie as keyof typeof roles;
      setUserRole(roles[roleKey].name);

      switch (roleKey) {
        case 'gp_head':
          setUserName('Sarpanch');
          break;
        case 'vwsc':
          setUserName('VWSC Member');
          break;
        case 'engineer':
          setUserName('Engineer');
          break;
        case 'public_user':
          setUserName('Public User');
          break;
        default:
          setUserName('User');
      }
    }
  }, []);


  const handleLogout = () => {
    startTransition(async () => {
      await logout();
    });
  };
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={`https://i.pravatar.cc/150?u=${userName}`} alt={userName} />
            <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userName}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {userRole}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>{translations.profile}</span>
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
