import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCRjgb6SWZa6UHjbYdOxGejqh_bBEedDhE",
  authDomain: "test-project-36d9b.firebaseapp.com",
  projectId: "test-project-36d9b",
  storageBucket: "test-project-36d9b.firebasestorage.app",
  messagingSenderId: "540859729856",
  appId: "1:540859729856:web:663e817788ba5bd9ffea25",
  measurementId: "G-G6H2482N3M",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
