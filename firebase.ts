// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.FIREBASE_APIKEY || "AIzaSyAU3NiOqJXKaGAJNBmkARkJtrxC3DZncAQ",
  authDomain: process.env.AUTHDOMAIN_KEY || "keytoneenergydrink.firebaseapp.com",
  projectId: process.env.PROJECTID || "keytoneenergydrink",
  storageBucket: process.env.STORAGEBUCKET ||  "keytoneenergydrink.firebasestorage.app",
  messagingSenderId: process.env.MESSAGINGSENDERID || "981299613930",
  appId: process.env.APPID || "1:981299613930:web:c892ed857c41bab66b0793",
  measurementId: process.env.MEASUREMENTID || "G-D5QY9WWF5W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);