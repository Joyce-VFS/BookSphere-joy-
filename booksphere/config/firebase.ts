// config/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// Web app's Firebase configuration
const firebaseConfig = {
apiKey: "AIzaSyCag2kNBgD_7jAcfmmwYE7G2paIwKr5dco",
authDomain: "booksphere-a8a89.firebaseapp.com",
projectId: "booksphere-a8a89",
storageBucket: "booksphere-a8a89.appspot.com",  // Corrected to .appspot.com
messagingSenderId: "626019262623",
appId: "1:626019262623:web:394af904c76870a183c2aa",
measurementId: "G-EJRWXSC399"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);