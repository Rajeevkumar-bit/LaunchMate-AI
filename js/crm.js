import { auth, db } from "../firebase/config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
collection,
addDoc,
serverTimestamp,
query,
where,
onSnapshot,
doc,
updateDoc,
deleteDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// ---------------------------
// Elements
// ---------------------------

const leadName=document.getElementById("leadName");

const leadEmail=document.getElementById("leadEmail");

const leadPhone=document.getElementById("leadPhone");

const leadStatus=document.getElementById("leadStatus");

const addLead=document.getElementById("addLead");

const leadList=document.getElementById("leadList");

const totalLeads=document.getElementById("totalLeads");

const qualifiedLeads=document.getElementById("qualifiedLeads");

const wonLeads=document.getElementById("wonLeads");

const lostLeads=document.getElementById("lostLeads");

const leadCounter=document.getElementById("leadCounter");

const userPhoto=document.getElementById("userPhoto");

// ---------------------------
// Current User
// ---------------------------

let currentUser=null;

// ---------------------------
// Authentication
// ---------------------------

onAuthStateChanged(auth,(user)=>{

if(!user){

window.location.href="index.html";

return;

}

currentUser=user;

if(user.photoURL){

userPhoto.src=user.photoURL;

}

loadLeads();

});

// ---------------------------
// Add Lead
// ---------------------------

addLead.addEventListener("click",async()=>{

const name=leadName.value.trim();

const email=leadEmail.value.trim();

const phone=leadPhone.value.trim();

const status=leadStatus.value;

if(name===""){

alert("Please enter a lead name.");

return;

}

try{

await addDoc(collection(db,"crm"),{

uid:currentUser.uid,

name,

email,

phone,

status,

createdAt:serverTimestamp()

});

leadName.value="";

leadEmail.value="";

leadPhone.value="";

leadStatus.value="New";

}catch(err){

console.error(err);

alert(err.message);

}

});
// ---------------------------
// Load Leads
// ---------------------------

function loadLeads(){

const q=query(

collection(db,"crm"),

where("uid","==",currentUser.uid)

);

onSnapshot(q,(snapshot)=>{

leadList.innerHTML="";

let total=0;
let qualified=0;
let won=0;
let lost=0;

if(snapshot.empty){

leadList.innerHTML="<p>No Leads Yet</p>";

totalLeads.innerText="0";
qualifiedLeads.innerText="0";
wonLeads.innerText="0";
lostLeads.innerText="0";
leadCounter.innerText="0";

return;

}

snapshot.forEach(doc=>{

const lead=doc.data();

total++;

if(lead.status==="Qualified") qualified++;
if(lead.status==="Won") won++;
if(lead.status==="Lost") lost++;

const card=document.createElement("div");

card.className="leadCard";

card.innerHTML=`

<div class="leadInfo">

<h3>${lead.name}</h3>

<p>${lead.email || "No Email"}</p>

<p>${lead.phone || "No Phone"}</p>

<span class="status ${lead.status}">
${lead.status}
</span>

</div>

<div class="actions">

<button class="editBtn" data-id="${doc.id}">
Edit
</button>

<button class="deleteBtn" data-id="${doc.id}">
Delete
</button>

</div>

`;

leadList.appendChild(card);

});

totalLeads.innerText=total;
qualifiedLeads.innerText=qualified;
wonLeads.innerText=won;
lostLeads.innerText=lost;
leadCounter.innerText=total;

// Activate buttons
attachButtons();

});

}
// ---------------------------
// Firestore Imports (ADD THESE TO YOUR IMPORT)
// ---------------------------
//
// Add these to your Firestore import at the TOP:
//
// doc,
// updateDoc,
// deleteDoc
//
// Example:
//
// import {
// collection,
// addDoc,
// serverTimestamp,
// query,
// where,
// onSnapshot,
// doc,
// updateDoc,
// deleteDoc
// } from "...firebase-firestore.js";
//


// ---------------------------
// Edit & Delete Buttons
// ---------------------------

function attachButtons(){

// Delete Lead
document.querySelectorAll(".deleteBtn").forEach(btn=>{

btn.onclick=async()=>{

const id=btn.dataset.id;

const confirmDelete=confirm("Delete this lead?");

if(!confirmDelete) return;

try{

await deleteDoc(doc(db,"crm",id));

}catch(err){

console.error(err);

alert(err.message);

}

};

});

// Edit Lead
document.querySelectorAll(".editBtn").forEach(btn=>{

btn.onclick=async()=>{

const id=btn.dataset.id;

const card=btn.closest(".leadCard");

const name=card.querySelector("h3").innerText;

const email=card.querySelectorAll("p")[0].innerText;

const phone=card.querySelectorAll("p")[1].innerText;

const status=card.querySelector(".status").innerText;

const newName=prompt("Lead Name",name);

if(newName===null) return;

const newEmail=prompt("Email",email);

if(newEmail===null) return;

const newPhone=prompt("Phone",phone);

if(newPhone===null) return;

const newStatus=prompt(

"Status (New, Contacted, Qualified, Won, Lost)",

status

);

if(newStatus===null) return;

try{

await updateDoc(doc(db,"crm",id),{

name:newName,

email:newEmail,

phone:newPhone,

status:newStatus

});

}catch(err){

console.error(err);

alert(err.message);

}

};

});

}