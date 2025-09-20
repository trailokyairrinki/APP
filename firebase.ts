import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyANtxIBgCetR2sYqGFnkrdJZ0rIO6uN4mc",
  authDomain: "gyan-setu-ed6bd.firebaseapp.com",
  projectId: "gyan-setu-ed6bd",
  storageBucket: "gyan-setu-ed6bd.firebasestorage.app",
  messagingSenderId: "844932025886",
  appId: "1:844932025886:web:e5c418500c21b15e34e80f",
  measurementId: "G-4CRS9C54JB"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
