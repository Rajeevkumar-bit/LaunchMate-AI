import { auth, db } from "../firebase/config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";


import {
    collection,
    addDoc,
    doc,
    getDoc,
    updateDoc,
    increment,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const messages = document.getElementById("chatMessages");
const prompt = document.getElementById("idea");
const sendBtn = document.getElementById("generate");
const generateLogoBtn = document.getElementById("generateLogo");

const generatedLogo = document.getElementById("generatedLogo");

const logoLoading = document.getElementById("logoLoading");

const generatedLogoBox = document.getElementById("generatedLogoBox");

prompt.addEventListener("keydown", (e) => {

    if (e.key === "Enter" && !e.shiftKey) {

        e.preventDefault();

        sendBtn.click();

    }

});

let currentUser = null;
let currentChat = [];
let currentChatId = null;

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "/";

        return;

    }

    currentUser = user;
    const creditText = document.getElementById("credits");

const userSnap = await getDoc(
    doc(db,"users",user.uid)
);

const userData = userSnap.data();

if(creditText){

    creditText.innerHTML =
    `${userData.credits}/10`;

}
    prompt.focus();

    const params=new URLSearchParams(window.location.search);

const chatId=params.get("chat");

const template=params.get("template");

if(template){

const prompts={

"AI SaaS Startup":
`Build a complete AI SaaS startup.

Include:

• Startup Name
• Tagline
• Problem
• Solution
• Target Audience
• Revenue Model
• MVP
• Features
• Marketing Plan
• Tech Stack
• Launch Plan`,

"Food Delivery Startup":
`Create a premium food delivery startup with complete business plan.`,

"Healthcare Startup":
`Create a healthcare startup with complete business model.`,

"Fintech Startup":
`Create a fintech startup with complete business plan.`,

"EdTech Startup":
`Create an education startup with complete business model.`,

"Ecommerce Startup":
`Create an ecommerce startup with complete business model.`

};

prompt.value=prompts[template];

sendBtn.click();

return;

}

    if (!chatId) return;

    console.log("Chat ID:", chatId);

    currentChatId = chatId;

    const chatDoc = await getDoc(

        doc(db, "users", user.uid, "chats", chatId)

    );

    if (!chatDoc.exists()) return;

    const chat = chatDoc.data();

    currentChat = chat.messages || [];

    messages.innerHTML = "";

    /* =========================
LOAD SAVED LOGO
========================= */

if(chat.logo){

showGeneratedLogo({

image:chat.logo.image,

prompt:chat.logo.prompt

});

}

    currentChat.forEach(msg => {

        if (msg.role === "user") {

            addUserMessage(msg.content);

        } else {

            addAIMessage(msg.content);

        }

    });

    const workspaceTitle = document.getElementById("workspaceTitle");

if (workspaceTitle) {

    workspaceTitle.innerHTML = chat.title;

}

});

sendBtn.onclick = async () => {

    const userDoc = await getDoc(
        doc(db, "users", currentUser.uid)
    );

    const userData = userDoc.data();

    if (userData.credits <= 0) {

        alert("🚫 Daily AI credits finished.");

        return;

    }

    const text = prompt.value.trim();


    if (!text) return;

    addUserMessage(text);

    prompt.value = "";

    sendBtn.disabled = true;

prompt.disabled = true;

sendBtn.innerHTML = "⚡ LaunchMate Thinking...";

    addLoading();

    try {

        currentChat.push({

            role: "user",

            content: text

        });

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                messages: currentChat.slice(-20)

            })

        });

        const data = await response.json();

if (!response.ok) {

    throw new Error(data.error);

}

        removeLoading();

        currentChat.push({

            role: "assistant",

            content: data.reply

        });

        addAIMessage(data.reply);
        await updateDoc(
    doc(db, "users", currentUser.uid),
    {
        credits: increment(-1)
    }
);
const latestUser = await getDoc(
    doc(db,"users",currentUser.uid)
);

const latestData = latestUser.data();

document.getElementById("credits").innerHTML =
`${latestData.credits}/10`;
        sendBtn.disabled = false;

prompt.disabled = false;

sendBtn.innerHTML = "🚀 Send";

prompt.focus();

        // Create chat on first message
if (!currentChatId) {

    const chatRef = await addDoc(
        collection(db, "users", currentUser.uid, "chats"),
        {
            title: text.length > 45
    ? text.substring(0,45) + "..."
    : text,
            messages: currentChat,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        }
    );

    currentChatId = chatRef.id;

} else {

    // Update existing chat after every new message
    await updateDoc(
doc(db,"users",currentUser.uid,"chats",currentChatId),
{
messages: currentChat,
updatedAt: serverTimestamp(),
lastMessage: text
}
);

}

    }

    catch (err) {

        removeLoading();

        addAIMessage(

`❌ ${err.message}`

);
        sendBtn.disabled = false;

prompt.disabled = false;

sendBtn.innerHTML = "🚀 Send";

prompt.focus();

    }

};

function addUserMessage(text){

    const div=document.createElement("div");

    div.className="userBubble";

    div.innerHTML=text.replace(/\n/g,"<br>");

    messages.appendChild(div);

    messages.scrollTop=messages.scrollHeight;

}

function addAIMessage(text){

    const div=document.createElement("div");

    div.className="aiBubble";

    div.innerHTML=text.replace(/\n/g,"<br>");

    messages.appendChild(div);

    messages.scrollTop=messages.scrollHeight;

}

function addLoading(){

    const div=document.createElement("div");

    div.className="aiBubble";

    div.id="loadingAI";

    div.innerHTML="✨ LaunchMate AI is thinking...";

    messages.appendChild(div);

    messages.scrollTop=messages.scrollHeight;

}

function removeLoading() {

    const loading = document.getElementById("loadingAI");

    if (loading) {

        loading.remove();

    }

}

// ================= LOGO =================

document.getElementById("goDashboard").onclick = () => {

    window.location.href="/dashboard.html";

};  

const newStartupBtn = document.getElementById("newStartup");

if (newStartupBtn) {

    newStartupBtn.onclick = () => {

        window.location.href = "/chat.html";

    };

}

document.getElementById("dashboardBtn").onclick = () => {

    window.location.href = "/dashboard.html";

};

const upgradeBtn=document.getElementById("upgradeBtn");

if(upgradeBtn){

upgradeBtn.onclick=()=>{

window.location.href="/premium.html";

};

}

document.getElementById("copyStartup").onclick = async () => {

    const aiMessages = currentChat
        .filter(m => m.role === "assistant")
        .map(m => m.content)
        .join("\n\n");

    if (!aiMessages) {

        alert("Nothing to copy.");

        return;

    }

    await navigator.clipboard.writeText(aiMessages);

    alert("✅ Startup copied.");

};
// ================= EXPORT PDF =================

document.getElementById("exportPdf").onclick = () => {

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    const startup = currentChat
        .map(msg => `${msg.role.toUpperCase()}\n\n${msg.content}`)
        .join("\n\n-----------------------------\n\n");

    pdf.setFont("helvetica");

    pdf.setFontSize(18);

    pdf.text("LaunchMate AI Startup Report", 20, 20);

    pdf.setFontSize(11);

    const lines = pdf.splitTextToSize(startup, 170);

    pdf.text(lines, 20, 35);

    pdf.save("LaunchMate-Startup.pdf");

};
// ================= WEBSITE BUILDER =================

document.getElementById("generateWebsite").onclick = async () => {

    if(currentChat.length===0){

        alert("❌ Build a startup first.");

        return;

    }

    const ok = confirm(

        "Generate a complete website for this startup?\n\nThis will cost 5 AI Credits."

    );

    if(!ok) return;

    window.location.href =
"website-builder.html";

};
// ================= DASHBOARD =================

const dashboardBtn = document.getElementById("dashboardBtn");

if(dashboardBtn){

dashboardBtn.onclick=()=>{

window.location.href="/dashboard.html";

};

}

// ================= UPGRADE =================

if(upgradeBtn){

upgradeBtn.onclick=()=>{

window.location.href="/premium.html";

};

}

// ================= LOGO =================

const logo=document.getElementById("goDashboard");

if(logo){

logo.onclick=()=>{

window.location.href="/dashboard.html";

};

}

// ================= TOOLS MENU =================

window.addEventListener("DOMContentLoaded",()=>{

const toolBtn=document.getElementById("toolBtn");
const toolMenu=document.getElementById("toolMenu");

if(!toolBtn || !toolMenu){
console.log("Tool elements missing");
return;
}

toolBtn.addEventListener("click",(e)=>{

e.stopPropagation();

toolMenu.classList.toggle("show");

console.log("Tool clicked");

});

toolMenu.addEventListener("click",(e)=>{

e.stopPropagation();

});

document.addEventListener("click",()=>{

toolMenu.classList.remove("show");

});

});
/* ==========================
AI LOGO POPUP
========================== */

const generateLogoTool=document.getElementById("generateLogoTool");

const logoModal=document.getElementById("logoModal");

const closeLogo=document.getElementById("closeLogo");

const logoCompany=document.getElementById("logoCompany");

const createLogo=document.getElementById("createLogo");

/*==============================
GENERATE AI LOGO
==============================*/

if(createLogo){

createLogo.onclick=async()=>{

if(currentChat.length===0){

alert("Generate a startup first.");

return;

}
    const chatSnapshot = await getDoc(

doc(
db,
"users",
currentUser.uid,
"chats",
currentChatId
)

);

const chatData = chatSnapshot.data();

if(chatData.logo){

const ok = confirm(

"This startup already has a logo.\n\nReplace it?"

);

if(!ok){

createLogo.disabled=false;

createLogo.innerHTML="🚀 Generate Logo";

return;

}

}


createLogo.disabled=true;

createLogo.innerHTML="Generating Logo...";

try{

const response=await fetch("/api/logo",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

messages:currentChat

})

});

const data = await response.json();

if(!response.ok){

throw new Error(data.error);

}

logoModal.style.display="none";

showGeneratedLogo({

image:data.image,

logoPrompt:data.prompt

});

// Save logo in this chat first
await updateDoc(
    doc(db, "users", currentUser.uid, "chats", currentChatId),
    {
        logo: {
            image: data.image,
            prompt:data.prompt,
            createdAt: serverTimestamp()
        }
    }
);

}
catch(err){

console.error(err);

alert(err.message);

}

createLogo.disabled=false;

createLogo.innerHTML="🚀 Generate Logo";

};

}

if(generateLogoTool){

generateLogoTool.onclick=()=>{

logoModal.style.display="flex";

/* Auto fill startup name */

if(currentChat.length>0){

const firstUser=currentChat.find(m=>m.role==="user");

if(firstUser){

logoCompany.value=firstUser.content.substring(0,60);

}

}

};

}

if(closeLogo){

closeLogo.onclick=()=>{

logoModal.style.display="none";

};

}

window.onclick=(e)=>{

if(e.target===logoModal){

logoModal.style.display="none";

}

};
/*======================================
SHOW GENERATED LOGO
======================================*/
function showGeneratedLogo(data){

const wrapper=document.createElement("div");

wrapper.className="aiBubble";

const imageUrl=data.image;

wrapper.innerHTML=`

<h3 style="margin-bottom:15px;">
🎨 AI Generated Logo
</h3>

<img
src="${imageUrl}"
class="generatedLogo"
loading="lazy"
>

<div class="logoActions">

<button class="downloadLogoBtn">
⬇ Download
</button>

<button class="deleteLogoBtn">
🗑 Delete
</button>

<button class="editLogoBtn">
✨ Edit (PRO)
</button>

</div>

`;

messages.appendChild(wrapper);

messages.scrollTop=messages.scrollHeight;

wrapper.querySelector(".downloadLogoBtn").onclick=async()=>{

const response=await fetch(imageUrl);

const blob=await response.blob();

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="LaunchMate-Logo.png";

a.click();

URL.revokeObjectURL(url);

};

wrapper.querySelector(".deleteLogoBtn").onclick=async()=>{

const ok=confirm("Delete this logo?");

if(!ok)return;

await updateDoc(

doc(
db,
"users",
currentUser.uid,
"chats",
currentChatId
),

{
logo:null
}

);

wrapper.remove();

};

wrapper.querySelector(".editLogoBtn").onclick=()=>{

alert("👑 Logo editing is available in LaunchMate Pro.");

};

}