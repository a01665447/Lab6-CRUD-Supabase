import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAjYTBCosgf2ZlgEPh8Z0zmzRlsAxWsSwQ",
  authDomain: "crud-firebase-c5de5.firebaseapp.com",
  projectId: "crud-firebase-c5de5",
  storageBucket: "crud-firebase-c5de5.firebasestorage.app",
  messagingSenderId: "450219884093",
  appId: "1:450219884093:web:84b737b8c1aa171575b454",
  measurementId: "G-7HJL4Q0YRB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export {db};