import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Ensure anonymous authentication for Firestore access if required
signInAnonymously(auth).catch((err) => {
  console.warn('Anonymous auth auto-signin skipped/failed:', err?.message || err);
});
