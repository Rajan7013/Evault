
'use client';
import { initializeApp, getApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, connectAuthEmulator, type Auth } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, type Firestore } from 'firebase/firestore';
import { getStorage, connectStorageEmulator, type FirebaseStorage } from 'firebase/storage';
import { firebaseConfig } from './config';

// The Firebase app instance
let firebaseApp: FirebaseApp;

// Functions to get the Firebase services
let auth: Auth;
let firestore: Firestore;
let storage: FirebaseStorage;

if (process.env.NEXT_PUBLIC_FIREBASE_EMULATOR_HOST) {
  // eslint-disable-next-line no-console
  console.log('Using Firebase emulators');
}

/**
 * Initializes the Firebase app and returns the Auth and Firestore services.
 * @returns An object containing the Firebase Auth and Firestore services.
 */
export function initializeFirebase() {
  if (!getApps().length) {
    firebaseApp = initializeApp(firebaseConfig);
  } else {
    firebaseApp = getApp();
  }

  auth = getAuth(firebaseApp);
  firestore = getFirestore(firebaseApp);
  storage = getStorage(firebaseApp);

  if (process.env.NEXT_PUBLIC_FIREBASE_EMULATOR_HOST) {
    const host = process.env.NEXT_PUBLIC_FIREBASE_EMULATOR_HOST;
    // It's safe to use the same host for all emulators
    // As per https://firebase.google.com/docs/emulator-suite/connect_and_prototype#connect_your_app_to_the_emulators
    connectAuthEmulator(auth, `http://${host}:9099`, {
      disableWarnings: true,
    });
    connectFirestoreEmulator(firestore, host, 8080);
    connectStorageEmulator(storage, host, 9199);
  }

  return { firebaseApp, auth, firestore, storage };
}

export * from './provider';
export * from './auth/use-user';
// Note: We are now using react-firebase-hooks, so we don't need these custom hooks anymore.
// export * from './firestore/use-doc';
// export * from './firestore/use-collection';
