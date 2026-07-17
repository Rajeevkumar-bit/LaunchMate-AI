import { auth, provider, db } from "../firebase/config.js";

import {
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

export async function login() {

    try {

        const result = await signInWithPopup(auth, provider);

        const user = result.user;

        const userRef = doc(db, "users", user.uid);

        const userSnap = await getDoc(userRef);

        // Create the document only once
        if (!userSnap.exists()) {

            await setDoc(doc(db, "users", user.uid), {

    name: user.displayName,

    email: user.email,

    photo: user.photoURL,

    credits: 10,

    premium: false,

    logoUsed: false,

logoUrl: "",

logoPrompt: "",

logoCreatedAt: null,

    lastCreditReset: new Date().toISOString().split("T")[0]

});

        }

        setTimeout(() => {

    window.location.href = "/dashboard.html";

},500);

    }

    catch (error) {

        console.error("LOGIN ERROR:", error);

        catch (error) {

    console.error("LOGIN ERROR:", error);
    console.error("CODE:", error.code);
    console.error("MESSAGE:", error.message);

    alert(
        "CODE: " + error.code +
        "\n\nMESSAGE: " + error.message
    );

}

    }

}

export async function logout() {

    await signOut(auth);

    window.location.href = "/index.html";

}

onAuthStateChanged(auth, (user) => {

    if (!loginBtn || !logoutBtn) return;

    if (user) {

        loginBtn.style.display = "none";
        logoutBtn.style.display = "inline-block";

        // If we're on the login page, go to dashboard
        if (
            window.location.pathname === "/" ||
            window.location.pathname.endsWith("index.html")
        ) {
            window.location.href = "/dashboard.html";
        }

    } else {

        loginBtn.style.display = "inline-block";
        logoutBtn.style.display = "none";

    }

});