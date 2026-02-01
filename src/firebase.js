// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBorDgqfTK-5SmPPZLDJk9SgINt3qJzQMA",
  authDomain: "iphone-granada-79c32.firebaseapp.com",
  projectId: "iphone-granada-79c32",
  storageBucket: "iphone-granada-79c32.firebasestorage.app",
  messagingSenderId: "103236964875",
  appId: "1:103236964875:web:4559141b47d3aa403b6d0e",
  measurementId: "G-V528QTNDX8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inicializa Firestore
export const db = getFirestore(app); // ✅ Esto es lo que importa ProductSearch.jsx