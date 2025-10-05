
'use client';

import React, { ReactNode } from 'react';
import { FirebaseProvider } from './provider';
import { getFirebase } from './index';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

/**
 * Ensures Firebase is initialized once on the client and provides it
 * to the rest of the application via FirebaseProvider.
 */
export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const { firebaseApp, firestore, auth } = getFirebase();

  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      firestore={firestore}
      auth={auth}
    >
      {children}
    </FirebaseProvider>
  );
}
