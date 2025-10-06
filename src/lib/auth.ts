
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { UserRole } from '@/lib/roles';

const COOKIE_NAME = 'jalsaathi_user_role';

// This function now only sets the role cookie and redirects.
// The actual Firebase sign-in is handled on the client.
export async function setRoleAndRedirect(role: UserRole) {
  cookies().set(COOKIE_NAME, role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  });

  if (role === 'public_user') {
    redirect('/home');
  } else {
    redirect('/dashboard');
  }
}

export async function logout() {
  cookies().delete(COOKIE_NAME);
  redirect('/login');
}

export async function getUserRole(): Promise<UserRole | null> {
  const cookieStore = cookies();
  const roleCookie = cookieStore.get(COOKIE_NAME);
  const role = roleCookie?.value;
  return role ? (role as UserRole) : null;
}
