// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBRFprNnS2CReY2jUWVt3ZFNzu3fJ-8J3U",
  authDomain: "netflixgpt-133b0.firebaseapp.com",
  projectId: "netflixgpt-133b0",
  storageBucket: "netflixgpt-133b0.firebasestorage.app",
  messagingSenderId: "58875182336",
  appId: "1:58875182336:web:cdf28d780d164fa80207e5",
  measurementId: "G-6T4MPXZDYZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
