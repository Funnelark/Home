// Funnelark Firebase Integration
// Firestore — saves all contact form leads

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyBlTaV_F6huDLoeKdPu8IqLPnvF1777Wgg",
  authDomain: "funnelark-edf1b.firebaseapp.com",
  projectId: "funnelark-edf1b",
  storageBucket: "funnelark-edf1b.firebasestorage.app",
  messagingSenderId: "444776420101",
  appId: "1:444776420101:web:adc53994047cf2f1d61d6c",
  measurementId: "G-0W2YDRNN5H"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// Save lead to Firestore
export async function saveLead(formData) {
  try {
    const docRef = await addDoc(collection(db, "leads"), {
      ...formData,
      createdAt: serverTimestamp(),
      status: "new"
    });
    console.log("Lead saved:", docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error saving lead:", error);
    return { success: false, error: error.message };
  }
}
