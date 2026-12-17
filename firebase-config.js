// firebase-config.js
// إعدادات Firebase المشتركة (Compat SDK - يعمل مباشرة بدون خادم)

const firebaseConfig = {
    apiKey: "AIzaSyBOMof05nInOqOrWdB_LYhvsjY6RaqOXCQ",
    authDomain: "albaraa-e3f3d.firebaseapp.com",
    projectId: "albaraa-e3f3d",
    storageBucket: "albaraa-e3f3d.firebasestorage.app",
    messagingSenderId: "740700398646",
    appId: "1:740700398646:web:bb4561c939c9b991a36497",
    measurementId: "G-24JS0W2CTG"
};

// تهيئة Firebase مرة واحدة
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// مرجع قاعدة البيانات المشترك
const db = firebase.firestore();

// ===== مرادفات لتسهيل الاستخدام (تشبه واجهة Modular) =====
const collection = (name) => db.collection(name);
const addDoc = (ref, data) => ref.add(data);
const getDocs = (ref) => ref.get();
const doc = (p1, p2) => {
    if (typeof p1 === 'string') return db.collection(p1).doc(p2);
    if (p1 && p1.ref) return p1.ref.doc(p2);
    return db.doc(p1);
};
const getDoc = (ref) => ref.get();
const setDoc = (ref, data) => ref.set(data);
const updateDoc = (ref, data) => ref.update(data);
const deleteDoc = (ref) => ref.delete();
const query = (ref, ...constraints) => {
    let q = ref;
    constraints.forEach(c => { if (c && c.apply) q = c.apply(q); });
    return q;
};
const where = (field, op, value) => ({ apply: (q) => q.where(field, op, value) });
const orderBy = (field, dir) => ({ apply: (q) => q.orderBy(field, dir || 'asc') });
const increment = (n) => firebase.firestore.FieldValue.increment(n);