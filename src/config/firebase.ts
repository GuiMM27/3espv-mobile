import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAgaVS7FkWi-XuFmxm-lxpckWrEl6ddQrI",
    authDomain: "espv-mobile-743de.firebaseapp.com",
    projectId: "espv-mobile-743de",
    storageBucket: "espv-mobile-743de.firebasestorage.app",
    messagingSenderId: "979744288617",
    appId: "1:979744288617:web:979ff10b0c4965a76d97f8",
    measurementId: "G-X25JYF5W74"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;