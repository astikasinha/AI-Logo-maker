// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "logo-generator-cdd38.firebaseapp.com",
  projectId: "logo-generator-cdd38",
  storageBucket: "logo-generator-cdd38.firebasestorage.app",
  messagingSenderId: "132047557956",
  appId: "1:132047557956:web:ffff8f3c793cc2d4303311",
  measurementId: "G-ZLZQYKT62F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db=getFirestore(app)