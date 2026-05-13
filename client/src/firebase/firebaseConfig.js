import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDS3GBgtzhZjSUpMahzl0aX-_iUjpIMBTM",
  authDomain: "alumni-d6995.firebaseapp.com",
  projectId: "alumni-d6995",
  storageBucket: "alumni-d6995.firebasestorage.app",
  messagingSenderId: "592895123351",
  appId: "1:592895123351:web:43ae8c7e86705d3932aed2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;