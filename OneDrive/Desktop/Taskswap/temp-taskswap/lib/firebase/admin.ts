import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getAuth, Auth } from 'firebase-admin/auth';

let app: App;
let auth: Auth;

// Initialize Firebase Admin SDK (server-side only)
// Temporarily bypassing Firebase for development/testing purposes
if (!getApps().length) {
  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID || 'demo-project',
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL || 'demo@demo.com',
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') || `-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDemoExample
-----END PRIVATE KEY-----`,
  };

  try {
    app = initializeApp({
      credential: cert(serviceAccount),
      projectId: serviceAccount.projectId,
    });
  } catch (error) {
    console.warn('Firebase initialization failed, running in development mode:', error);
    // For development, create a minimal app without credentials
    app = initializeApp({
      projectId: serviceAccount.projectId,
    });
  }
} else {
  app = getApps()[0];
}

auth = getAuth(app);

export { auth as adminAuth };

// Verify Firebase ID token
export async function verifyFirebaseToken(token: string) {
  try {
    const decodedToken = await auth.verifyIdToken(token);
    return {
      uid: decodedToken.uid,
      email: decodedToken.email,
      emailVerified: decodedToken.email_verified,
      name: decodedToken.name,
      picture: decodedToken.picture,
    };
  } catch (error) {
    console.error('Firebase token verification failed:', error);
    throw new Error('Invalid or expired token');
  }
}