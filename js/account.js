import { auth, db } from "../firebase/config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
    doc,
    getDoc,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const accountPhoto = document.getElementById("accountPhoto");
const accountName = document.getElementById("accountName");
const accountEmail = document.getElementById("accountEmail");
const accountPlan = document.getElementById("accountPlan");
const accountCredits = document.getElementById("accountCredits");
const accountProjects = document.getElementById("accountProjects");
const accountUID = document.getElementById("accountUID");
const logoutAccount = document.getElementById("logoutAccount");

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "/";
        return;

    }

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) return;

    const data = userSnap.data();

    accountName.innerHTML = data.name;

    accountEmail.innerHTML = data.email;

    accountCredits.innerHTML = data.credits;

    accountPlan.innerHTML =
        data.premium ? "⭐ PREMIUM" : "FREE";

    accountUID.innerHTML = user.uid;

    if (data.photo) {

        accountPhoto.src = data.photo;

    }

    const chats = await getDocs(

        collection(db, "users", user.uid, "chats")

    );

    accountProjects.innerHTML = chats.size;

});

logoutAccount.onclick = async () => {

    await signOut(auth);

    window.location.href = "/";

};