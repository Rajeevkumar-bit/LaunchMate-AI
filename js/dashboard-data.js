import { auth, db } from "../firebase/config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
    doc,
    onSnapshot,
    collection,
    query,
    where,
    orderBy,
    limit
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const credits = document.querySelector(".credits b");
const avatar = document.querySelector(".avatar");

const leadCount = document.getElementById("leadCount");
const callCount = document.getElementById("callCount");
const revenue = document.getElementById("revenue");
const projectCount = document.getElementById("projectCount");

const projectContainer = document.querySelector(".glassCard #recentProjects");

onAuthStateChanged(auth,(user)=>{

if(!user){

location.href="index.html";

return;

}

const userRef=doc(db,"users",user.uid);

onSnapshot(userRef,(snap)=>{

if(!snap.exists()) return;

const data=snap.data();

credits.textContent=data.credits||0;

avatar.src=data.photo;

projectCount.textContent=data.stats?.projects||0;

leadCount.textContent=data.stats?.leads||0;

callCount.textContent=data.stats?.calls||0;

revenue.textContent="$"+(data.stats?.revenue||0);

});

const q=query(

collection(db,"projects"),

where("uid","==",user.uid),

orderBy("createdAt","desc"),

limit(5)

);

onSnapshot(q,(snapshot)=>{

if(!projectContainer) return;

projectContainer.innerHTML="";

snapshot.forEach(doc=>{

const p=doc.data();

projectContainer.innerHTML+=`

<div class="project">

<div class="projectIcon">

🚀

</div>

<div>

<h4>${p.title}</h4>

<p>${p.category}</p>

</div>

</div>

`;

});

});

});