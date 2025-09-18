// lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCSPvQ7aKgtqRZUlMAaU6Pey9L6gNapVrY",
  authDomain: "jgv-kripp-live.firebaseapp.com",
  projectId: "jgv-kripp-live",
  storageBucket: "jgv-kripp-live.firebasestorage.app",
  messagingSenderId: "929549010814",
  appId: "1:929549010814:web:45fb1738c0a7a1f466152f"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const appId = `jgv-data-${firebaseConfig.projectId}`;

export { db, auth, appId, onAuthStateChanged, signInAnonymously };
