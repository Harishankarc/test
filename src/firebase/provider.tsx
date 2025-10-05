
'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Auth, User } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from './error-emitter';
import { useUser as useUserHook } from './auth/use-user';
import { Loader2 } from 'lucide-react';

interface FirebaseContextType {
  firebaseApp: FirebaseApp | null;
  firestore: Firestore | null;
  auth: Auth | null;
  user: User | null;
  isUserLoading: boolean;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

interface FirebaseProviderProps {
  children: ReactNode;
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}

function FirebaseErrorListener() {
  const { toast } = useToast();

  React.useEffect(() => {
    const handleError = (error: Error) => {
      console.error("Caught a permission error:", error);
      toast({
        variant: "destructive",
        title: "Permission Error",
        description: error.message,
        duration: 9000,
      });
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, [toast]);

  return null;
}

export function FirebaseProvider({
  children,
  firebaseApp,
  firestore,
  auth,
}: FirebaseProviderProps) {
  const { user, isUserLoading } = useUserHook();

  const value = { firebaseApp, firestore, auth, user, isUserLoading };

  // This is the crucial change. We do not render the children until we have a user.
  // This prevents any data fetching hooks from running before authentication is complete.
  if (isUserLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Initializing Session...</p>
        </div>
      </div>
    );
  }

  return (
    <FirebaseContext.Provider value={value}>
      {children}
      <FirebaseErrorListener />
    </FirebaseContext.Provider>
  );
}

export const useFirebase = (): FirebaseContextType => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};
