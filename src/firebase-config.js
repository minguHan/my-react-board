import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABEcLT88xYoj8JTRwQAX3krjnmuvGLGpM",
  authDomain: "my-react-f7420.firebaseapp.com",
  projectId: "my-react-f7420",
  storageBucket: "my-react-f7420.firebasestorage.app",
  messagingSenderId: "360036407087",
  appId: "1:360036407087:web:4a1bab57db99b50263f3da"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);