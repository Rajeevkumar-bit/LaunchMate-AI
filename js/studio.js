import { auth } from "../firebase/config.js";

import {
onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

onAuthStateChanged(auth,(user)=>{

if(!user){

window.location.href="/";

return;

}

});

// ================= DASHBOARD =================

document.getElementById("dashboardBtn").onclick=()=>{

window.location.href="dashboard.html";

};

// ================= PROJECTS =================

document.getElementById("projectsBtn").onclick=()=>{

window.location.href="projects.html";

};

// ================= TEMPLATES =================

document.getElementById("templatesBtn").onclick=()=>{

window.location.href="templates.html";

};

// ================= BRAND KIT =================

document.getElementById("brandBtn").onclick=()=>{

window.location.href="brandkit.html";

};

// ================= DOMAINS =================

document.getElementById("domainsBtn").onclick=()=>{

window.location.href="domains.html";

};

// ================= ANALYTICS =================

document.getElementById("analyticsBtn").onclick=()=>{

window.location.href="analytics.html";

};

// ================= STARTUP =================

document.getElementById("startupStudio").onclick=()=>{

window.location.href="chat.html";

};

// ================= LOGO =================

document.getElementById("logoStudio").onclick=()=>{

window.location.href="chat.html";

};

// ================= WEBSITE =================

document.getElementById("websiteStudio").onclick=()=>{

window.location.href="website-builder.html";

};

// ================= MARKETING =================

document.getElementById("marketingStudio").onclick=()=>{

alert("Coming Soon 🚀");

};

// ================= PACKAGING =================

document.getElementById("packagingStudio").onclick=()=>{

window.location.href="chat.html";

};

// ================= PITCH =================

document.getElementById("pitchStudio").onclick=()=>{

alert("Coming Soon 🚀");

};