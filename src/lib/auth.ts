
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { UserRole } from '@/lib/roles';
import { getFirebaseAdmin } from './firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initiateEmailSignUp } from '@/firebase/non-blocking-login';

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

export async function signUpWithEmail(email: string, password: string, role: UserRole): Promise<{ error?: string }> {
  try {
    const { auth, db } = getFirebaseAdmin();
    
    // Check if user already exists
    try {
      await auth.getUserByEmail(email);
      return { error: 'This email is already in use.' };
    } catch (error: any) {
      if (error.code !== 'auth/user-not-found') {
        throw error; // Re-throw unexpected errors
      }
      // If user not found, continue to create user.
    }

    const userRecord = await auth.createUser({
      email,
      password,
    });

    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      email: userRecord.email,
      role: role,
      createdAt: FieldValue.serverTimestamp(),
    });

  } catch (error: any) {
    console.error('Error in signUpWithEmail:', error);
    // Avoid returning specific auth error codes to the client
    return { error: 'An unexpected error occurred during sign up.' };
  }

  // If sign up is successful, set the role cookie and redirect
  await setRoleAndRedirect(role);
  // This redirect will throw an error to end execution, which is expected.
  return {};
}

// New non-blocking sign-up function
export async function signUpWithEmailNonBlocking(email: string, password: string, role: UserRole): Promise<{ error?: string }> {
  // We will not await the user creation here.
  // Instead, we'll just set the cookie and redirect.
  // The client-side onAuthStateChanged listener will handle the login state.
  
  // Note: This is an optimistic update. We assume the user creation will succeed.
  // A more robust solution might involve a temporary state or a different flow
  // if sign-up failure needs to be handled gracefully on the client *after* redirect.
  
  initiateEmailSignUp(email, password, role).catch(error => {
    // This will run in the background. We can log the error on the server.
    console.error("Background sign-up failed:", error);
  });

  await setRoleAndRedirect(role);
  return {};
}

