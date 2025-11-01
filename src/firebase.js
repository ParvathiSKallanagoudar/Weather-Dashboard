// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAH2cLt5yuNaJVf9Amy4kVq-K7FBU2IYOA",
  authDomain: "weather-dashboard-app-7c053.firebaseapp.com",
  projectId: "weather-dashboard-app-7c053",
  storageBucket: "weather-dashboard-app-7c053.firebasestorage.app",
  messagingSenderId: "692572445003",
  appId: "1:692572445003:web:6a8a857256c694a44630ce",
  measurementId: "G-NQFH8T6JM9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const firestore = getFirestore(app); // optional, for Firestore sync later
export default app;
