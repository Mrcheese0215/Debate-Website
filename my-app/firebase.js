import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyAt8t0OAhf1leLA8LwHRfHygaEsThmuP_o",
    authDomain: "staleydebate-c98d3.firebaseapp.com",
    projectId: "staleydebate-c98d3",
    storageBucket: "staleydebate-c98d3.firebasestorage.app",
    messagingSenderId: "491298366498",
    appId: "1:491298366498:web:e087e01157171eccdf567b",
    measurementId: "G-GEFLDP8BY8"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };