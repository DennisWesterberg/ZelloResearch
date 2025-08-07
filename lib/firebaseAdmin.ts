import { cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

/**
 * Initierar en Firestore‑instans om servicekontonyckel finns definierad som
 * JSON i miljövariabeln FIREBASE_SERVICE_ACCOUNT. Om inget hittas
 * returneras undefined och inga skrivningar görs.
 */
export function initFirestore() {
  try {
    const credentialsJson = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!credentialsJson) {
      return undefined;
    }
    const credentials = JSON.parse(credentialsJson);
    const app = initializeApp({ credential: cert(credentials) });
    const db = getFirestore(app);
    return db;
  } catch (err) {
    console.error('Kunde inte initiera Firestore', err);
    return undefined;
  }
}