// ========================================
// LaunchMate AI Startup Generator
// Part 1
// ========================================

import { auth, db } from "../firebase/config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
    doc,
    getDoc,
    updateDoc,
    collection,
    addDoc,
    serverTimestamp,
    query,
    where,
    orderBy,
    limit,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// ------------------------------
// DOM
// ------------------------------

const ideaBox = document.getElementById("startupIdea");
const category = document.getElementById("category");
const creativity = document.getElementById("creativity");

const generateBtn = document.getElementById("generateStartup");
const clearBtn = document.getElementById("clearIdea");

const loadingBox = document.getElementById("loadingBox");
const resultBox = document.getElementById("resultBox");

const creditsValue = document.getElementById("creditsValue");
const todayUsage = document.getElementById("todayUsage");
const userPhoto = document.getElementById("userPhoto");

let currentUser = null;
let generatedMarkdown = "";
let currentCredits = 0;

// ------------------------------
// Login Check
// ------------------------------

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "/index.html";
        return;

    }

    currentUser = user;

    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) return;

    const data = snap.data();

    currentCredits = data.credits || 0;

    creditsValue.textContent = currentCredits;

    if (data.photo) {
        userPhoto.src = data.photo;
    }

    if (data.stats) {
        todayUsage.textContent = data.stats.projects || 0;
    }

});

// ------------------------------
// Clear Button
// ------------------------------

clearBtn.addEventListener("click", () => {

    ideaBox.value = "";

    resultBox.innerHTML = `
        <div class="placeholder">
            <h3>Your AI report will appear here.</h3>
            <p>Enter a startup idea and click Generate.</p>
        </div>
    `;

});

// ------------------------------
// Generate Startup
// ------------------------------

generateBtn.addEventListener("click", async () => {

    if (!currentUser) return;

    const idea = ideaBox.value.trim();

    if (idea.length < 5) {

        alert("Please enter a detailed startup idea.");

        return;

    }

    if (currentCredits <= 0) {

        alert("You don't have enough credits.");

        return;

    }

    loadingBox.classList.remove("hidden");
    resultBox.classList.add("hidden");

    generateBtn.disabled = true;
    generateBtn.innerHTML = "Generating...";

    try {

        const response = await fetch("/api/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                idea,

                category: category.value,

                creativity: creativity.value

            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.error || "Generation failed.");

        }

        generatedMarkdown = data.text;

        resultBox.innerHTML = `
            <div class="markdown-body">
                ${marked.parse(generatedMarkdown)}
            </div>
        `;

        loadingBox.classList.add("hidden");
        resultBox.classList.remove("hidden");

    } catch (err) {

        loadingBox.classList.add("hidden");
        resultBox.classList.remove("hidden");

        showToast(err.message,"error");

    } finally {

        generateBtn.disabled = false;

        generateBtn.innerHTML = `
            <i data-lucide="sparkles"></i>
            Generate Startup
        `;

        if (window.lucide) {
            lucide.createIcons();
        }

    }

});
// ========================================
// Part 2 - Save Project & Update Firestore
// ========================================

const saveBtn = document.getElementById("saveProject");
const copyBtn = document.getElementById("copyMarkdown");
const downloadBtn = document.getElementById("downloadMarkdown");

saveBtn.addEventListener("click", async () => {

    if (!generatedMarkdown) {
        showToast("Generate a startup first.","error");
        return;
    }

    try {

        // Save Project
        await addDoc(collection(db, "projects"), {

            uid: currentUser.uid,

            title: ideaBox.value,

            category: category.value,

            creativity: creativity.value,

            content: generatedMarkdown,

            createdAt: serverTimestamp()

        });

        // Update User
        const userRef = doc(db, "users", currentUser.uid);

        const userSnap = await getDoc(userRef);

        const userData = userSnap.data();

        const stats = userData.stats || {};

        await updateDoc(userRef, {

            credits:currentCredits-1,

"stats.projects":(stats.projects||0)+1,

"stats.lastProject":ideaBox.value,

"stats.lastGenerated":Date.now()

        });

        currentCredits--;

        creditsValue.textContent = currentCredits;

        todayUsage.textContent =
            (stats.projects || 0) + 1;

        // Notification
        await addDoc(collection(db, "notifications"), {

            uid: currentUser.uid,

            title: "Startup Generated",

            message:
                "Your AI startup has been saved successfully.",

            read: false,

            createdAt: serverTimestamp()

        });

        showToast("✅ Startup saved successfully!");
        window.location.href="dashboard.html";

    } catch (err) {

        console.error(err);

        showToast("Unable to save project.","error");

    }

});

// ========================================
// Copy Markdown
// ========================================

copyBtn.addEventListener("click", async () => {

    if (!generatedMarkdown) {

        showToast("Nothing to copy","error");

        return;

    }

    await navigator.clipboard.writeText(generatedMarkdown);

    copyBtn.innerHTML = "Copied ✓";

    setTimeout(() => {

        copyBtn.innerHTML = `
        <i data-lucide="copy"></i>
        Copy
        `;

        lucide.createIcons();

    },2000);

});

// ========================================
// Download Markdown
// ========================================

downloadBtn.addEventListener("click",()=>{

    if(!generatedMarkdown){

        showToast("Nothing to download","error");

        return;

    }

    const blob=new Blob(

        [generatedMarkdown],

        {type:"text/markdown"}

    );

    const a=document.createElement("a");

    a.href=URL.createObjectURL(blob);

    a.download="LaunchMate_Startup.md";

    a.click();

    URL.revokeObjectURL(a.href);

});

// ========================================
// Recent Projects Loader
// ========================================


const recentContainer=document.getElementById("recentProjects");

onAuthStateChanged(auth,(user)=>{

if(!user)return;

const q=query(

collection(db,"projects"),

where("uid","==",user.uid),

orderBy("createdAt","desc"),

limit(5)

);

onSnapshot(q,(snapshot)=>{

recentContainer.innerHTML="";

if(snapshot.empty){

recentContainer.innerHTML=`

<div class="empty">

<p>No Projects Yet</p>

</div>

`;

return;

}

snapshot.forEach(doc=>{

const p=doc.data();

recentContainer.innerHTML+=`

<div class="projectItem">

<div>

<h4>${p.title}</h4>

<p>${p.category}</p>

</div>

</div>

`;

});

});

});
// ============================
// Toast
// ============================

function showToast(message,type="success"){

const container=document.getElementById("toastContainer");

const toast=document.createElement("div");

toast.className=`toast ${type}`;

toast.innerHTML=message;

container.appendChild(toast);

setTimeout(()=>{

toast.remove();

},3000);

}