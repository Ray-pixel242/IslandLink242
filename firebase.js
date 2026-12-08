import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const firebaseConfig = {
    apiKey: "AIzaSyBeZC0KPI4WeLnceoYhS0RC13sH_zpazeM",
    authDomain: "islandlink242.firebaseapp.com",
    projectId: "islandlink242",
    storageBucket: "islandlink242.firebasestorage.app",
    messagingSenderId: "902222952467",
    appId: "1:902222952467:web:4e3f0ad86c61df915e27e6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export { signInWithEmailAndPassword, createUserWithEmailAndPassword };