
import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  // When running locally, the GOOGLE_APPLICATION_CREDENTIALS env var will be set.
  // On App Hosting, the service account is auto-discovered.
  admin.initializeApp();
}

export const firebaseAdmin = admin;
