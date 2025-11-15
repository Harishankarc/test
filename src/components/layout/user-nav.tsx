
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
import { roles, UserRole } from '@/lib/roles';

export type UserNavProps = {
  translations: {
    profile: string;
    logout: string;
    logging_out: string;
  }
}

type ProfileInfo = {
    name: string;
    email: string;
    avatarUrl: string;
    roleName: string;
};

const profileData: Record<UserRole, ProfileInfo> = {
    gp_head: {
        name: 'Sarpanch Sharma',
        email: 'sarpanch.sharma@example.gov.in',
        avatarUrl: 'https://i.pravatar.cc/150?u=sarpanch',
        roleName: 'Gram Panchayat Head'
    },
    vwsc: {
        name: 'Rani Devi',
        email: 'rani.devi@vwsc.example.org',
        avatarUrl: 'https://i.pravatar.cc/150?u=vwsc',
        roleName: 'VWSC Member'
    },
    engineer: {
        name: 'Anil Kumar',
        email: 'anil.kumar@block.example.gov.in',
        avatarUrl: 'https://i.pravatar.cc/150?u=engineer',
        roleName: 'Block/District Engineer'
    },
    public_user: {
        name: 'Citizen',
        email: 'citizen@example.com',
        avatarUrl: 'https://i.pravatar.cc/150?u=public',
        roleName: 'Public User'
    }
};

export function UserNav({ translations }: UserNavProps) {
  const [isPending, startTransition] = React.useTransition();
  const [profile, setProfile] = React.useState<ProfileInfo | null>(null);

  React.useEffect(() => {
    const roleCookie = document.cookie.split('; ').find(row => row.startsWith('jalsaathi_user_role='))?.split('=')[1];
    
    if (roleCookie && roleCookie in profileData) {
      const roleKey = roleCookie as UserRole;
      setProfile(profileData[roleKey]);
    } else {
      // Fallback for an unknown role
      setProfile({
        name: 'User',
        email: 'user@example.com',
        avatarUrl: 'https://i.pravatar.cc/150',
        roleName: 'User'
      });
    }
  }, []);


  const handleLogout = () => {
    startTransition(async () => {
      await logout();
    });
  };
  
  if (!profile) {
      return null; // Or a loading skeleton
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={profile.avatarUrl} alt={profile.name} />
            <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{profile.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {profile.email}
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
