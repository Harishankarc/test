
'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, signInAnonymously, User } from 'firebase/auth';
import { getFirebase } from '@/firebase';

export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export const useUser = (): UserHookResult => {
  const { auth } = getFirebase();
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [isUserLoading, setUserLoading] = useState(true);
  const [userError, setUserError] = useState<Error | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        if (firebaseUser) {
          setUser(firebaseUser);
          setUserLoading(false);
        } else {
          // If no user, attempt anonymous sign-in as fallback
          signInAnonymously(auth)
            .then(userCredential => {
              setUser(userCredential.user);
              setUserLoading(false);
            })
            .catch((error) => {
              console.error("Anonymous sign-in failed:", error);
              setUser(null);
              setUserError(error);
              setUserLoading(false);
            });
        }
      },
      (error) => {
        console.error("Auth state error:", error);
        setUser(null);
        setUserError(error);
        setUserLoading(false);
      }
    );

    return () => unsubscribe();
  }, [auth]);

  return { user, isUserLoading, userError };
};
