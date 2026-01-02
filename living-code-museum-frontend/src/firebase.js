import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDEsMZNUPcmcl8ceBHHFV7JnArzKrNu81g",
  authDomain: "living-code-museum.firebaseapp.com",
  projectId: "living-code-museum",
  storageBucket: "living-code-museum.firebasestorage.app",
  messagingSenderId: "315722228918",
  appId: "1:315722228918:web:b24af8196c2bc2038c3217",
  measurementId: "G-SJQ179W76J"
};

const app = initializeApp(firebaseConfig);

// 🔐 Firebase Authentication instance
export const auth = getAuth(app);
