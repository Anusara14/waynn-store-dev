// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add your Firebase configuration
// Replace this with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDlL5_cY9TOxNPCaujiYCYLj4dlAUrjF-Y",
  authDomain: "waynn-store.firebaseapp.com",
  projectId: "waynn-store",
  storageBucket: "waynn-store.firebasestorage.app",
  messagingSenderId: "1086701286109",
  appId: "1:1086701286109:web:e6ad75a86472d9fcbb6134",
  measurementId: "G-FLXC56L473"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Firebase Authentication
export const auth = getAuth(app);

export default app;
