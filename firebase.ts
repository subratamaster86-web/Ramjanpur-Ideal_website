
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// আপনার প্রদত্ত Firebase কনফিগারেশন
const firebaseConfig = {
  apiKey: "AIzaSyD_UgmdJfN3lCQANtLfiE9a1i7cTtNiulY",
  authDomain: "rita-sms.firebaseapp.com",
  projectId: "rita-sms",
  storageBucket: "rita-sms.firebasestorage.app",
  messagingSenderId: "866900194644",
  appId: "1:866900194644:web:0507ec9a76bc5d871fc4c1",
  measurementId: "G-ELRBXT0L6N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
