import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Copy these values straight from your Firebase console → Project Settings → General → Your apps
const firebaseConfig = {
  apiKey: "AIzaSyDgS9mflwBozfbof-W0kypFOOlAVaW79fk",
  authDomain: "plantish-app.firebaseapp.com",
  projectId: "plantish-app",
  storageBucket: "plantish-app.firebasestorage.app",
  messagingSenderId: "1022506213799",
  appId: "1:1022506213799:web:e62cffe52db1f901565682",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
