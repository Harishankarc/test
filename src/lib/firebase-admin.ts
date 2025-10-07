
import * as admin from 'firebase-admin';

let app: admin.app.App;

if (!admin.apps.length) {
  // In a deployed environment, Google-provided service account credentials will be used.
  // For local development, you would set the GOOGLE_APPLICATION_CREDENTIALS env var.
  app = admin.initializeApp();
} else {
  app = admin.app();
}

const auth = admin.auth();
const db = admin.firestore();

export function getFirebaseAdmin() {
  return { app, auth, db };
}
