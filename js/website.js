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


// -----------------------------
// Elements
// -----------------------------

const websiteIdea=document.getElementById("websiteIdea");

const websiteStyle=document.getElementById("websiteStyle");

const websiteColor=document.getElementById("websiteColor");

const generateWebsite=document.getElementById("generateWebsite");

const websiteOutput=document.getElementById("websiteOutput");

const websitePreview=document.getElementById("websitePreview");

const loading=document.getElementById("loading");

const copyWebsite=document.getElementById("copyWebsite");

const downloadWebsite=document.getElementById("downloadWebsite");

const saveWebsite=document.getElementById("saveWebsite");

const userPhoto=document.getElementById("userPhoto");

const creditsValue=document.getElementById("creditsValue");


// -----------------------------
// Variables
// -----------------------------

let currentUser=null;

let generatedHTML="";


// -----------------------------
// Authentication
// -----------------------------

onAuthStateChanged(auth,async(user)=>{

if(!user){

window.location.href="index.html";

return;

}

currentUser=user;

if(user.photoURL){

userPhoto.src=user.photoURL;

}

const userRef=doc(db,"users",user.uid);

const snap=await getDoc(userRef);

if(snap.exists()){

const data=snap.data();

creditsValue.innerText=data.credits ?? 0;

}

});


// -----------------------------
// Generate Website
// -----------------------------

generateWebsite.addEventListener("click",generateSite);
// -----------------------------
// Generate Website Function
// -----------------------------

async function generateSite(){

const idea=websiteIdea.value.trim();

const style=websiteStyle.value;

const color=websiteColor.value;

if(!idea){

alert("Please enter your startup idea.");

return;

}

loading.style.display="block";

websiteOutput.textContent="";

websitePreview.srcdoc="";

generateWebsite.disabled=true;

try{

const response=await fetch("/api/generate",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

idea,

type:"website",

style,

color

})

});

const data=await response.json();

if(!response.ok){

throw new Error(data.error || "Failed to generate website.");

}

// AI returns HTML
generatedHTML=data.text;

// Show code
websiteOutput.textContent=generatedHTML;

// Live Preview
websitePreview.srcdoc=generatedHTML;

}catch(err){

console.error(err);

alert(err.message);

}finally{

loading.style.display="none";

generateWebsite.disabled=false;

}

}
// -----------------------------
// Copy HTML
// -----------------------------

copyWebsite.addEventListener("click",async()=>{

if(!generatedHTML){

alert("Generate a website first.");

return;

}

try{

await navigator.clipboard.writeText(generatedHTML);

alert("Website HTML copied successfully!");

}catch(err){

console.error(err);

}

});


// -----------------------------
// Download HTML
// -----------------------------

downloadWebsite.addEventListener("click",()=>{

if(!generatedHTML){

alert("Generate a website first.");

return;

}

const blob=new Blob(

[generatedHTML],

{type:"text/html"}

);

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="launchmate-website.html";

a.click();

URL.revokeObjectURL(url);

});


// -----------------------------
// Save Website
// -----------------------------

saveWebsite.addEventListener("click",async()=>{

if(!generatedHTML){

alert("Generate a website first.");

return;

}

try{

await addDoc(

collection(db,"projects"),

{

uid:currentUser.uid,

type:"website",

idea:websiteIdea.value.trim(),

style:websiteStyle.value,

color:websiteColor.value,

content:generatedHTML,

createdAt:serverTimestamp()

}

);

await updateDoc(

doc(db,"users",currentUser.uid),

{

credits:increment(-1),

"stats.websites":increment(1),

lastGenerated:serverTimestamp()

}

);

const snap=await getDoc(doc(db,"users",currentUser.uid));

if(snap.exists()){

creditsValue.innerText=snap.data().credits;

}

alert("Website saved successfully!");

}catch(err){

console.error(err);

alert(err.message);

}

});
