// ======================================
// Firebase Imports
// ======================================

import { auth, db } from "../firebase/config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {

collection,

addDoc,

query,

where,

orderBy,

onSnapshot,

serverTimestamp,

doc,

updateDoc,

deleteDoc

} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// ======================================
// DOM Elements
// ======================================

const modal=document.getElementById("projectModal");

const newProjectBtn=document.getElementById("newProjectBtn");

const cancelProject=document.getElementById("cancelProject");

const createProject=document.getElementById("createProject");

const projectList=document.getElementById("projectList");

const searchProject=document.getElementById("searchProject");

const projectName=document.getElementById("projectName");

const projectCategory=document.getElementById("projectCategory");

const projectDescription=document.getElementById("projectDescription");

const totalProjects=document.getElementById("totalProjects");

const favoriteProjects=document.getElementById("favoriteProjects");

const activeProjects=document.getElementById("activeProjects");

let currentUser=null;

let allProjects=[];
// ======================================
// Modal
// ======================================

newProjectBtn.onclick=()=>{

modal.classList.remove("hidden");

}

cancelProject.onclick=()=>{

modal.classList.add("hidden");

}

window.onclick=(e)=>{

if(e.target===modal){

modal.classList.add("hidden");

}

}
// ======================================
// Authentication
// ======================================

onAuthStateChanged(auth,(user)=>{

if(!user){

location.href="index.html";

return;

}

currentUser=user;

loadProjects();

});
// ======================================
// Create Project
// ======================================

createProject.onclick=async()=>{

const name=projectName.value.trim();

if(!name){

alert("Enter Business Name");

return;

}

await addDoc(

collection(db,"projects"),

{

uid: currentUser.uid,

businessName: name,

slug: name.toLowerCase().replace(/\s+/g, "-"),

category: projectCategory.value,

description: projectDescription.value,

websiteCreated: false,

logoCreated: false,

crmCreated: false,

ivrCreated: false,

favorite: false,

status: "active",

createdAt: serverTimestamp()

}

);

projectName.value="";

projectDescription.value="";

modal.classList.add("hidden");

};
// ======================================
// Load Projects
// ======================================

function loadProjects(){

const q=query(

collection(db,"projects"),

where("uid","==",currentUser.uid),

orderBy("createdAt","desc")

);

onSnapshot(q,(snapshot)=>{

allProjects=[];

snapshot.forEach(docSnap=>{

allProjects.push({

id:docSnap.id,

...docSnap.data()

});

});

renderProjects(allProjects);

});

}
// ======================================
// Render Projects
// ======================================

function renderProjects(projects){

projectList.innerHTML="";

if(projects.length===0){

projectList.innerHTML=`

<div class="emptyProjects">

<h2>No Projects Yet</h2>

<p>Create your first AI business.</p>

</div>

`;

totalProjects.textContent=0;

favoriteProjects.textContent=0;

activeProjects.textContent=0;

return;

}

let favCount=0;

projects.forEach(project=>{

if(project.favorite) favCount++;

projectList.innerHTML+=`

<div class="projectCard">

<div class="projectTop">

<h2>${project.businessName}</h2>

<span

class="favorite"

data-id="${project.id}">

${project.favorite?"⭐":"☆"}

</span>

</div>

<div class="category">

${project.category}

</div>

<p class="projectDescription">

${project.description}

</p>

<div class="projectBottom">

<button

class="openProject"

data-id="${project.id}">

Open

</button>

<button

class="deleteProject"

data-id="${project.id}">

Delete

</button>

</div>

</div>

`;

});

totalProjects.textContent=projects.length;

favoriteProjects.textContent=favCount;

activeProjects.textContent=projects.length;

attachProjectEvents();

}