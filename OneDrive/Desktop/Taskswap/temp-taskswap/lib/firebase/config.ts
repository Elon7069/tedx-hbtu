import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDy36QL1vtruAGdHKEmWuOdwRhI41DOX-k",
  authDomain: "loanbank-41984.firebaseapp.com",
  projectId: "loanbank-41984",
  storageBucket: "loanbank-41984.firebasestorage.app",
  messagingSenderId: "857192555996",
  appId: "1:857192555996:web:aec023a01245f628689b19"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;