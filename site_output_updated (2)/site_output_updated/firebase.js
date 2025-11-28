// firebase.js - V8
const firebaseConfig = {
  apiKey: "AIzaSyDVPnTYSYB22nOn7sIK2L6gv8veSs8tz-A",
  authDomain: "lojinha-online-6d5de.firebaseapp.com",
  projectId: "lojinha-online-6d5de",
  storageBucket: "lojinha-online-6d5de.appspot.com",
  messagingSenderId: "1015761132652",
  appId: "1:1015761132652:web:62e38d46d8e749a5710c49"
};

// Inicializa Firebase (V8)
firebase.initializeApp(firebaseConfig);

// Auth & Firestore
const auth = firebase.auth();
const db = firebase.firestore();

// Torna global para outras páginas
window.auth = auth;
window.db = db;
