import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyARnayHAQ2GRZn7EciJOQFcP1m3yOy1bcc",
  authDomain: "inventory-system-b9881.firebaseapp.com",
  projectId: "inventory-system-b9881",
  storageBucket: "inventory-system-b9881.firebasestorage.app",
  messagingSenderId: "753651316498",
  appId: "1:753651316498:web:01da5c92b6e2d56bfea5cb",
  databaseURL: "https://inventory-system-b9881-default-rtdb.asia-southeast1.firebasedatabase.app/"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);