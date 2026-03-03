// Firebase Configuration
// This file contains the connection settings for your Firebase project.
const firebaseConfig = {
    apiKey: "AIzaSyDa5IctyHVOLYlL3pQ74oZlkDmBW8__RFk",
    authDomain: "anaaki-keisan.firebaseapp.com",
    databaseURL: "https://anaaki-keisan-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "anaaki-keisan",
    storageBucket: "anaaki-keisan.firebasestorage.app",
    messagingSenderId: "1049232858006",
    appId: "1:1049232858006:web:f5434008472536cde35bb7",
    measurementId: "G-H58Z89RHEE"
};

// Initialize Firebase (using Compat SDK loaded via CDN script tags in index.html)
if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
} else {
    console.error("Firebase SDK not loaded!");
}
