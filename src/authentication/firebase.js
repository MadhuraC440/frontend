// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider,signInWithPhoneNumber,RecaptchaVerifier} from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLjXak2Ed4uQuiQvPQ9x4Qm2Ann5JzQ3I",
  authDomain: "website-7e5fc.firebaseapp.com",
  projectId: "website-7e5fc",
  storageBucket: "website-7e5fc.firebasestorage.app",
  messagingSenderId: "611924365875",
  appId: "1:611924365875:web:8d6fa204eda3366d04c946",
  measurementId: "G-TP26RHBX50"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
