import { auth, db } from "../firebase/config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {

doc,
getDoc,
setDoc,
serverTimestamp

} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";


// ============================
// Elements
// ============================
const businessName=document.getElementById("businessName");

const businessCategory=document.getElementById("businessCategory");

const businessDescription=document.getElementById("businessDescription");

const businessWebsite=document.getElementById("businessWebsite");

const businessEmail=document.getElementById("businessEmail");

const businessPhone=document.getElementById("businessPhone");

const language=document.getElementById("language");

const voice=document.getElementById("voice");

const services=document.getElementById("services");

const pricing=document.getElementById("pricing");

const faq=document.getElementById("faq");

const address=document.getElementById("address");

const policies=document.getElementById("policies");

const extraInfo=document.getElementById("extraInfo");

const saveSettings=document.getElementById("saveSettings");

const saveKnowledge=document.getElementById("saveKnowledge");

const userPhoto=document.getElementById("userPhoto");

const chatArea=document.getElementById("chatArea");

const userQuestion=document.getElementById("userQuestion");

const askAI=document.getElementById("askAI");


// ============================
// Variables
// ============================

let currentUser=null;

let businessData={};


// ============================
// Authentication
// ============================

onAuthStateChanged(auth,async(user)=>{

if(!user){

window.location.href="index.html";

return;

}

currentUser=user;

if(user.photoURL){

userPhoto.src=user.photoURL;

}

await loadBusiness();

});
// ============================
// Load Business
// ============================

async function loadBusiness(){

const ref=doc(db,"ivr",currentUser.uid);

const snap=await getDoc(ref);

if(!snap.exists()) return;

businessData=snap.data();

businessName.value=businessData.businessName || "";

businessCategory.value=businessData.businessCategory || "Restaurant";

businessDescription.value=businessData.businessDescription || "";

businessWebsite.value=businessData.businessWebsite || "";

businessEmail.value=businessData.businessEmail || "";

businessPhone.value=businessData.businessPhone || "";

language.value=businessData.language || "English";

voice.value=businessData.voice || "Emma";

services.value=businessData.services || "";

pricing.value=businessData.pricing || "";

faq.value=businessData.faq || "";

address.value=businessData.address || "";

policies.value=businessData.policies || "";

extraInfo.value=businessData.extraInfo || "";

}


// ============================
// Save Business Settings
// ============================

saveSettings.addEventListener("click",saveBusiness);

async function saveBusiness(){

await setDoc(

doc(db,"ivr",currentUser.uid),

{

businessName:businessName.value,

businessCategory:businessCategory.value,

businessDescription:businessDescription.value,

businessWebsite:businessWebsite.value,

businessEmail:businessEmail.value,

businessPhone:businessPhone.value,

language:language.value,

voice:voice.value,

updatedAt:serverTimestamp()

},

{merge:true}

);

alert("Business settings saved.");

}
// ============================
// Save Knowledge Base
// ============================

saveKnowledge.addEventListener("click",async()=>{

await setDoc(

doc(db,"ivr",currentUser.uid),

{

services:services.value,

pricing:pricing.value,

faq:faq.value,

address:address.value,

policies:policies.value,

extraInfo:extraInfo.value,

updatedAt:serverTimestamp()

},

{merge:true}

);

businessData.services=services.value;

businessData.pricing=pricing.value;

businessData.faq=faq.value;

businessData.address=address.value;

businessData.policies=policies.value;

businessData.extraInfo=extraInfo.value;

alert("Knowledge Base Saved.");

});
// ============================
// Ask AI
// ============================

askAI.addEventListener("click",askAssistant);

userQuestion.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

askAssistant();

}

});

async function askAssistant(){

const question=userQuestion.value.trim();

if(question==="") return;

chatArea.innerHTML+=`

<div class="user">

${question}

</div>

`;

userQuestion.value="";

chatArea.scrollTop=chatArea.scrollHeight;

const response=await getAIResponse(question);

chatArea.innerHTML+=`

<div class="bot">

${response}

</div>

`;

chatArea.scrollTop=chatArea.scrollHeight;

}
// ===================================
// Smart AI Receptionist
// ===================================

async function getAIResponse(question){

const q = question.toLowerCase();

// Services
if(
q.includes("service") ||
q.includes("provide") ||
q.includes("offer")
){

return businessData.services ||

"No services have been added yet.";

}

// Pricing
if(
q.includes("price") ||
q.includes("cost") ||
q.includes("fee") ||
q.includes("charge")
){

return businessData.pricing ||

"No pricing information available.";

}

// FAQ
if(
q.includes("faq") ||
q.includes("question") ||
q.includes("help")
){

return businessData.faq ||

"No FAQs have been added.";

}

// Address
if(
q.includes("address") ||
q.includes("location") ||
q.includes("where")
){

return businessData.address ||

"No business address available.";

}

// Policies
if(
q.includes("policy") ||
q.includes("refund") ||
q.includes("return")
){

return businessData.policies ||

"No policies available.";

}

// Contact
if(
q.includes("phone") ||
q.includes("call") ||
q.includes("contact")
){

return `

Phone:
${businessData.businessPhone || "Not Available"}

Email:
${businessData.businessEmail || "Not Available"}

Website:
${businessData.businessWebsite || "Not Available"}

`;

}

// Business
if(
q.includes("business") ||
q.includes("company") ||
q.includes("about")
){

return businessData.businessDescription ||

"No business description available.";

}

// Greeting
return `

👋 Hello!

Welcome to ${businessData.businessName || "our business"}.

How may I help you today?

You can ask me about:

• Services

• Pricing

• Address

• Policies

• Contact Details

• FAQs

`;

}