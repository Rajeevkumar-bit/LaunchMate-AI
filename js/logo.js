import { auth, db } from "../firebase/config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
doc,
getDoc,
collection,
addDoc,
updateDoc,
serverTimestamp,
increment
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";


// ==========================
// Elements
// ==========================

const logoIdea=document.getElementById("logoIdea");

const logoStyle=document.getElementById("logoStyle");

const logoColor=document.getElementById("logoColor");

const generateLogo=document.getElementById("generateLogo");

const promptOutput=document.getElementById("promptOutput");

const logoGrid=document.getElementById("logoGrid");

const userPhoto=document.getElementById("userPhoto");

const creditsValue=document.getElementById("creditsValue");


// ==========================
// Variables
// ==========================

let currentUser=null;

let generatedPrompt="";

let generatedImages=[];


// ==========================
// Authentication
// ==========================

onAuthStateChanged(auth,async(user)=>{

if(!user){

window.location.href="index.html";

return;

}

currentUser=user;

if(user.photoURL){

userPhoto.src=user.photoURL;

}

const snap=await getDoc(doc(db,"users",user.uid));

if(snap.exists()){

creditsValue.innerText=snap.data().credits ?? 0;

}

});


// ==========================
// Generate Button
// ==========================

generateLogo.addEventListener("click",generateLogoPrompt);
// ==========================
// Generate AI Prompt
// ==========================

async function generateLogoPrompt(){

const idea=logoIdea.value.trim();

const style=logoStyle.value;

const color=logoColor.value;

if(!idea){

alert("Please enter a startup name.");

return;

}

promptOutput.textContent="Generating AI logo prompt...";

logoGrid.innerHTML="<div class='empty'>Generating logos...</div>";

try{

const response=await fetch("/api/generate",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

idea,

type:"logo",

style,

color

})

});

const data=await response.json();

if(!response.ok){

throw new Error(data.error || "Failed.");

}

generatedPrompt=data.text;

promptOutput.textContent=generatedPrompt;

// Generate Images
await generateImages();

}catch(err){

console.error(err);

promptOutput.textContent=err.message;

}

}