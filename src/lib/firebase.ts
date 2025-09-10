// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAycbKduJ7INK0Z8y2RxgV_-8HF58BG5hg",
  authDomain: "bcitech-8c3b0.firebaseapp.com",
  projectId: "bcitech-8c3b0",
  storageBucket: "bcitech-8c3b0.firebasestorage.app",
  messagingSenderId: "873514369251",
  appId: "1:873514369251:web:6cc857ebde207392aa05d6",
  measurementId: "G-QVKB1D294H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Analytics (optional)
export const analytics = getAnalytics(app);

export default app;
