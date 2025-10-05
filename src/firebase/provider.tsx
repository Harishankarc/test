'use client';

import React, { DependencyList, createContext, useContext, ReactNode, useMemo, useState, useEffect } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { Auth, User, onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';
import { Toaster } from '@/components/ui/toaster';
import { initializeFirebase } from '@/firebase'; // Assuming initializeFirebase is correctly set up

// Define the shape of the Firebase services
interface FirebaseServices {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}

// Internal state for user authentication
interface UserAuthState {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

// Combined state for the Firebase context
export interface FirebaseContextState {
  firebaseServices: FirebaseServices | null; // Can be null until initialized
  // User authentication state
  user: User | null;
  isUserLoading: boolean; // True during initial auth check
  userError: Error | null; // Error from auth listener
}

// Return type for useFirebase()
export interface FirebaseServicesAndUser {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

// Return type for useUser()
export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

// React Context
export const FirebaseContext = createContext<FirebaseContextState | undefined>(undefined);

/**
 * FirebaseProvider manages and provides Firebase services and user authentication state.
 * It now handles its own initialization on the client side.
 */
export const FirebaseProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [firebaseServices, setFirebaseServices] = useState<FirebaseServices | null>(null);
  const [userAuthState, setUserAuthState] = useState<UserAuthState>({
    user: null,
    isUserLoading: true,
    userError: null,
  });

  // Effect to initialize Firebase services on mount
  useEffect(() => {
    // This runs only on the client
    const services = initializeFirebase();
    setFirebaseServices(services);
  }, []); // Empty dependency array ensures this runs only once on mount

  // Effect to subscribe to Firebase auth state changes
  useEffect(() => {
    // Wait until services are initialized
    if (!firebaseServices) {
      return;
    }

    const { auth } = firebaseServices;

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUserAuthState({ user: firebaseUser, isUserLoading: false, userError: null });
      },
      (error) => {
        console.error("FirebaseProvider: onAuthStateChanged error:", error);
        setUserAuthState({ user: null, isUserLoading: false, userError: error });
      }
    );
    return () => unsubscribe();
  }, [firebaseServices]);
  
  const contextValue = useMemo((): FirebaseContextState => {
    return {
      firebaseServices,
      user: userAuthState.user,
      isUserLoading: userAuthState.isUserLoading || !firebaseServices, // Also loading if services aren't ready
      userError: userAuthState.userError,
    };
  }, [firebaseServices, userAuthState]);

  // Render children only after we have a user (anonymous or signed-in)
  // This prevents child components from making authenticated requests before auth is ready.
  if (contextValue.isUserLoading) {
      return null; // Or a global loading spinner
  }

  // Attempt anonymous sign-in if no user is present after loading.
  if (!contextValue.user && firebaseServices) {
    signInAnonymously(firebaseServices.auth).catch((error) => {
        console.error("FirebaseProvider: Anonymous sign-in failed:", error);
        // We might want to set an error state here.
    });
    return null; // Don't render children until we have a user from anonymous sign-in.
  }

  return (
    <FirebaseContext.Provider value={contextValue}>
      <FirebaseErrorListener />
      {children}
      <Toaster />
    </FirebaseContext.Provider>
  );
};

/**
 * Hook to access core Firebase services and user authentication state.
 * Throws error if services are not available or used outside provider.
 */
export const useFirebase = (): FirebaseServicesAndUser => {
  const context = useContext(FirebaseContext);

  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider.');
  }

  if (!context.firebaseServices) {
    // This case should be rare now since the provider waits for initialization.
    throw new Error('Firebase services not available. This may be due to server-side rendering. Ensure this hook is used in a client component.');
  }

  return {
    ...context.firebaseServices,
    user: context.user,
    isUserLoading: context.isUserLoading,
    userError: context.userError,
  };
};

/** Hook to access Firebase Auth instance. */
export const useAuth = (): Auth => {
  const { auth } = useFirebase();
  return auth;
};

/** Hook to access Firestore instance. */
export const useFirestore = (): Firestore => {
  const { firestore } = useFirebase();
  return firestore;
};

/** Hook to access Firebase App instance. */
export const useFirebaseApp = (): FirebaseApp => {
  const { firebaseApp } = useFirebase();
  return firebaseApp;
};

type MemoFirebase <T> = T & {__memo?: boolean};

export function useMemoFirebase<T>(factory: () => T, deps: DependencyList): T | (MemoFirebase<T>) {
  const memoized = useMemo(factory, deps);
  
  if(typeof memoized !== 'object' || memoized === null) return memoized;
  (memoized as MemoFirebase<T>).__memo = true;
  
  return memoized;
}

/**
 * Hook specifically for accessing the authenticated user's state.
 */
export const useUser = (): UserHookResult => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a FirebaseProvider.');
  }
  return { user: context.user, isUserLoading: context.isUserLoading, userError: context.userError };
};
