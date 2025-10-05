
'use client';

import React, { createContext, useContext, ReactNode, useMemo, useState, useEffect } from 'react';
import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInAnonymously, User, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// --- Core Initialization (ensure it only runs once) ---
let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

if (!getApps().length) {
  try {
    firebaseApp = initializeApp();
  } catch (e) {
    firebaseApp = initializeApp(firebaseConfig);
  }
  auth = getAuth(firebaseApp);
  firestore = getFirestore(firebaseApp);
} else {
  firebaseApp = getApp();
  auth = getAuth(firebaseApp);
  firestore = getFirestore(firebaseApp);
}

// --- User Hook ---
export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

const useFirebaseAuth = (): UserHookResult => {
    const [user, setUser] = useState<User | null>(null);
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
                    // If no user, attempt anonymous sign-in
                    signInAnonymously(auth)
                        .then(userCredential => {
                             setUser(userCredential.user);
                             setUserLoading(false);
                        })
                        .catch((error) => {
                            console.error("Anonymous sign-in failed:", error);
                            setUserError(error);
                            setUserLoading(false);
                        });
                }
            },
            (error) => {
                console.error("Auth state error:", error);
                setUserError(error);
                setUserLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    return { user, isUserLoading, userError };
};


// --- Main Hook to Access Everything ---
export interface FirebaseServicesAndUser {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export const useFirebase = (): FirebaseServicesAndUser => {
    const { user, isUserLoading, userError } = useFirebaseAuth();

    return {
        firebaseApp,
        firestore,
        auth,
        user,
        isUserLoading,
        userError,
    };
};

// --- Other Utility Hooks and Functions ---
export const useAuth = (): Auth => auth;
export const useFirestore = (): Firestore => firestore;
export const useFirebaseApp = (): FirebaseApp => firebaseApp;
export const useUser = useFirebaseAuth;

type MemoFirebase <T> = T & {__memo?: boolean};

export function useMemoFirebase<T>(factory: () => T, deps: React.DependencyList): T | (MemoFirebase<T>) {
  const memoized = React.useMemo(factory, deps);
  
  if(typeof memoized !== 'object' || memoized === null) return memoized;
  (memoized as MemoFirebase<T>).__memo = true;
  
  return memoized;
}

export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
