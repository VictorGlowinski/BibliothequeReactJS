// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBdWOn3_ZJbSZl3DOAk_g275oeXGHBTyUE",
  authDomain: "bibliotheque-3057c.firebaseapp.com",
  projectId: "bibliotheque-3057c",
  storageBucket: "bibliotheque-3057c.firebasestorage.app",
  messagingSenderId: "739033638845",
  appId: "1:739033638845:web:1ca164fe0cddfeb75894d4",
  measurementId: "G-CX9YRP7C6Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const firestore = getFirestore(app); 

export { analytics, app, auth, firestore };
