
'use client';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { type FirebaseApp } from 'firebase/app';
import { type Auth } from 'firebase/auth';
import { type Firestore } from 'firebase/firestore';
import { type FirebaseStorage } from 'firebase/storage';

// Define the context shape
interface FirebaseContextValue {
  firebaseApp: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
  storage: FirebaseStorage | null;
}

// Create the context
const FirebaseContext = createContext<FirebaseContextValue | null>(null);

interface FirebaseProviderProps {
  children: ReactNode;
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
  storage: FirebaseStorage;
}

/**
 * Provides the Firebase app, auth, and firestore instances to the component tree.
 * @param props The provider props.
 * @returns The provider component.
 */
export function FirebaseProvider({
  children,
  firebaseApp,
  auth,
  firestore,
  storage,
}: FirebaseProviderProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const contextValue = useMemo(
    () => ({ firebaseApp, auth, firestore, storage }),
    [firebaseApp, auth, firestore, storage],
  );

  return (
    <FirebaseContext.Provider value={contextValue}>
      {isMounted ? children : null}
    </FirebaseContext.Provider>
  );
}

// Hooks to access the Firebase services
export const useFirebase = () => {
  return useContext(FirebaseContext);
};

export const useFirebaseApp = () => {
  const context = useContext(FirebaseContext);
  if (!context?.firebaseApp) {
    throw new Error('useFirebaseApp must be used within a FirebaseProvider');
  }
  return context.firebaseApp;
};

export const useAuth = () => {
  const context = useContext(FirebaseContext);
  if (!context?.auth) {
    throw new Error('useAuth must be used within a FirebaseProvider');
  }
  return context.auth;
};

export const useFirestore = () => {
  const context = useContext(FirebaseContext);
  if (!context?.firestore) {
    throw new Error('useFirestore must be used within a FirebaseProvider');
  }
  return context.firestore;
};

export const useStorage = () => {
  const context = useContext(FirebaseContext);
  if (!context?.storage) {
    throw new Error('useStorage must be used within a FirebaseProvider');
  }
  return context.storage;
};
