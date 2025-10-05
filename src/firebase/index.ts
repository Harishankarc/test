
'use client';

import React from 'react';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';
import { useUser } from './auth/use-user';
import { useCollection } from './firestore/use-collection';
import { useDoc } from './firestore/use-doc';
import { FirebaseProvider, useFirebase } from './provider';
import { FirebaseClientProvider } from './client-provider';

// --- Core Initialization (ensure it only runs once) ---
let firebaseApp: FirebaseApp;
if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig);
} else {
  firebaseApp = getApp();
}

const auth = getAuth(firebaseApp);
const firestore = getFirestore(firebaseApp);

export function getFirebase() {
  return { firebaseApp, auth, firestore };
}

// --- Utility Hooks ---
export const useAuth = (): Auth => auth;
export const useFirestore = (): Firestore => firestore;
export const useFirebaseApp = (): FirebaseApp => firebaseApp;

// --- Memoization Hook ---
type MemoFirebase<T> = T & { __memo?: boolean };
export function useMemoFirebase<T>(factory: () => T, deps: React.DependencyList): T | MemoFirebase<T> {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const memoized = React.useMemo(factory, deps);
  if (typeof memoized !== 'object' || memoized === null) return memoized;
  (memoized as MemoFirebase<T>).__memo = true;
  return memoized;
}

// --- Barrel Exports ---
export {
  useUser,
  useCollection,
  useDoc,
  FirebaseProvider,
  FirebaseClientProvider,
  useFirebase,
};

export * from './errors';
export * from './error-emitter';
