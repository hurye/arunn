// firebase-config.js
// إعدادات Firebase (Compat SDK) - يعمل مباشرة من GitHub Pages ومن localhost

const firebaseConfig = {
    apiKey: "AIzaSyBOMof05nInOqOrWdB_LYhvsjY6RaqOXCQ",
    authDomain: "albaraa-e3f3d.firebaseapp.com",
    projectId: "albaraa-e3f3d",
    storageBucket: "albaraa-e3f3d.firebasestorage.app",
    messagingSenderId: "740700398646",
    appId: "1:740700398646:web:bb4561c939c9b991a36497",
    measurementId: "G-24JS0W2CTG"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// قاعدة البيانات المشتركة
window.db = firebase.firestore();