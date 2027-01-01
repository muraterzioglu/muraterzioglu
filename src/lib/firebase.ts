import {
  getApp,
  getApps,
  initializeApp,
  type FirebaseApp,
  type FirebaseOptions,
} from "firebase/app";
import type { Analytics } from "firebase/analytics";

export const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyDWT414gxdMgTjqccCjzR5PB75t2rhDr2Y",
  authDomain: "murat-codes.firebaseapp.com",
  projectId: "murat-codes",
  storageBucket: "murat-codes.firebasestorage.app",
  messagingSenderId: "536671649759",
  appId: "1:536671649759:web:f424662d9f1a3412844e6a",
  measurementId: "G-14RN9JKQRP",
};

export function getFirebaseApp(): FirebaseApp {
  return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

let analyticsInstance: Analytics | null = null;

export async function initFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") {
    return null;
  }

  if (analyticsInstance !== null) {
    return analyticsInstance;
  }

  const { getAnalytics, isSupported } = await import("firebase/analytics");
  if (!(await isSupported())) {
    return null;
  }

  analyticsInstance = getAnalytics(getFirebaseApp());
  return analyticsInstance;
}
