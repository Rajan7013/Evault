
'use client';
import { initializeApp, getApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { firebaseConfig } from './config';

// The Firebase app instance
let firebaseApp: FirebaseApp;

// Functions to get the Firebase services
let auth: Auth;
let firestore: Firestore;
let storage: FirebaseStorage;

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

  return { firebaseApp, auth, firestore, storage };
}

export * from './provider';
export * from './auth/use-user';
// Note: We are now using react-firebase-hooks, so we don't need these custom hooks anymore.
// export * from './firestore/use-doc';
// export * from './firestore/use-collection';
