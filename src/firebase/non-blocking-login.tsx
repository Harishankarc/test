
'use server';
import { getFirebaseAdmin } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import type { UserRole } from '@/lib/roles';

/** 
 * Initiate email/password sign-up (non-blocking). 
 * This is a server action that starts the process but doesn't wait for it to finish.
 */
export async function initiateEmailSignUp(email: string, password: string, role: UserRole): Promise<void> {
  // This function is designed to be called without 'await'.
  // It will run in the background on the server.
  try {
    const { auth, db } = getFirebaseAdmin();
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
    console.log(`Successfully created user: ${userRecord.uid}`);
  } catch (error) {
    // We can log the error on the server for debugging.
    console.error('Background user creation failed:', error);
    // Since this is non-blocking, we don't throw the error back to the client here.
    // The client has already optimistically proceeded.
  }
}
