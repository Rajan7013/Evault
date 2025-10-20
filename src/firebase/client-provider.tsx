
'use client';

import { useMemo, type ReactNode } from 'react';
import { FirebaseProvider } from './provider';
import { initializeFirebase } from '.';
import { FirebaseErrorListener } from '@/components/firebase-error-listener';

/**
 * Provides the Firebase app, auth, and firestore instances to the component tree, for use in client components.
 * This provider should be used at the root of the app.
 * @param props The provider props.
 * @returns The provider component.
 */
export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const { firebaseApp, auth, firestore, storage } = useMemo(
    () => initializeFirebase(),
    [],
  );

  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      auth={auth}
      firestore={firestore}
      storage={storage}
    >
      <FirebaseErrorListener />
      {children}
    </FirebaseProvider>
  );
}

    