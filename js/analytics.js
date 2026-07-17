import { auth, db } from "../firebase/config.js";

import {

onAuthStateChanged

} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {

doc,
getDoc,
collection,
getDocs

} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

onAuthStateChanged(auth,async(user)=>{

if(!user){

location="/";

return;

}

const userDoc=await getDoc(

doc(db,"users",user.uid)

);

const userData=userDoc.data();

const chats=await getDocs(

collection(db,"users",user.uid,"chats")

);

document.getElementById("totalProjects").innerHTML=

chats.size;

document.getElementById("totalUses").innerHTML=

userData.aiUses||0;

document.getElementById("accountType").innerHTML=

userData.premium?"PRO":"FREE";

document.getElementById("creditsLeft").innerHTML=

userData.premium?"∞":userData.credits;

});

// Navigation

dashboardBtn.onclick=()=>location="dashboard.html";

studioBtn.onclick=()=>location="studio.html";

projectsBtn.onclick=()=>location="projects.html";

templatesBtn.onclick=()=>location="templates.html";

brandBtn.onclick=()=>location="brandkit.html";

domainsBtn.onclick=()=>location="domains.html";