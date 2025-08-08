// firebase-config.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDK0KX_00JXIv9BoGcBlJWxnKKfJbd_NU4",
  authDomain: "gsa-booking.firebaseapp.com",
  projectId: "gsa-booking",
  storageBucket: "gsa-booking.appspot.com",  // ✅ corrected
  messagingSenderId: "815789664002",
  appId: "1:815789664002:web:625d2747c95925ff16841b",
  measurementId: "G-HKHTD1CJ7V"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
