import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAiaCpWYScK08Gb0jGQv_P4IthpETa9boE",
  authDomain: "launchmate-ai-a0683.firebaseapp.com",
  projectId: "launchmate-ai-a0683",
  storageBucket: "launchmate-ai-a0683.firebasestorage.app",
  messagingSenderId: "357181077099",
  appId: "1:357181077099:web:0d56aa8b65517e852c632e"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

const provider = new GoogleAuthProvider();

provider.setCustomParameters({
  prompt: "select_account"
});

export { auth, db, provider };