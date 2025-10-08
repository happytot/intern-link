// src/firebase.js

// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app"; // Import getApps and getApp for checking initialization
import { getAuth } from "firebase/auth"; // 👈 1. IMPORT AUTHENTICATION
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQURb5l1aBSFuBvXxB7ZrHe7L-PnB7Mz0",
  authDomain: "internlink-9f2af.firebaseapp.com",
  projectId: "internlink-9f2af",
  storageBucket: "internlink-9f2af.firebasestorage.app",
  messagingSenderId: "415718607993",
  appId: "1:415718607993:web:963d2374be445d3dc718a8",
  measurementId: "G-38EK0FLBH4"
};

// Initialize Firebase (Safely initialize only once)
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app); // 👈 2. EXPORT AUTHENTICATION
export const analytics = getAnalytics(app);