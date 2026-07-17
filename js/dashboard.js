import { auth, db } from "../firebase/config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
    doc,
    getDoc,
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const welcomeText = document.getElementById("welcomeText");

const profileName = document.getElementById("profileName");
const profileImage = document.getElementById("profileImage");

const menuName = document.getElementById("menuName");
const menuEmail = document.getElementById("menuEmail");
const menuImage = document.getElementById("menuImage");

const projectCount = document.getElementById("projectCount");
const aiUses = document.getElementById("aiUses");

const logoStatus = document.getElementById("logoStatus");

const historyList = document.getElementById("historyList");

const newStartupBtn =
document.getElementById("newStartupBtn");

const openStudioBtn =
document.getElementById("openStudioBtn");

let currentUser = null;

let allChats = [];

onAuthStateChanged(auth, async(user)=>{

if(!user){

window.location.href="/";

return;

}

currentUser=user;

await loadDashboard();

});

async function loadDashboard(){

try{

const userRef=doc(

db,

"users",

currentUser.uid

);

const userSnap=await getDoc(userRef);

if(!userSnap.exists()){

return;

}

const userData=userSnap.data();

if(welcomeText){

welcomeText.innerHTML=
`👋 Welcome back, ${userData.name}!`;

}

if(profileName){

profileName.innerHTML=userData.name;

}

if(menuName){

menuName.innerHTML=userData.name;

}

if(menuEmail){

menuEmail.innerHTML=userData.email;

}

const photo=userData.photo || currentUser.photoURL;

if(photo){

if(profileImage){

profileImage.src=photo;

}

if(menuImage){

menuImage.src=photo;

}

}

if(logoStatus){

logoStatus.innerHTML=userData.premium

? "🎨 HD Logo : Unlimited (PRO)"

: userData.logoUsed

? "🎨 HD Logo : ❌ Used"

: "🎨 HD Logo : ✅ Available";

}

const snap=await getDocs(

query(

collection(

db,

"users",

currentUser.uid,

"chats"

),

orderBy(

"updatedAt",

"desc"

)

)

);

allChats=[];

snap.forEach(docSnap=>{

allChats.push({

id:docSnap.id,

...docSnap.data()

});

});

if(projectCount){

projectCount.innerHTML=

allChats.length;

}

if(aiUses){

aiUses.innerHTML=

userData.aiUses || 0;

}

renderHistory(allChats);

}catch(err){

console.error(err);

if(historyList){

historyList.innerHTML=`

<div class="resultCard">

Failed to load dashboard.

</div>

`;

}

}

}
function renderHistory(chats){

if(!historyList)return;

historyList.innerHTML="";

if(chats.length===0){

historyList.innerHTML=`

<div class="resultCard">

No startups yet.

</div>

`;

return;

}

chats.forEach(chat=>{

const date=chat.updatedAt

?chat.updatedAt.toDate().toLocaleString()

:"Just now";

historyList.innerHTML+=`

<div class="resultCard startupCard"

data-id="${chat.id}">

<h3>

${chat.title||"Untitled Startup"}

</h3>

<p style="color:#9ca3af">

${date}

</p>

</div>

`;

});

attachEvents();

}

function attachEvents(){

document.querySelectorAll(".startupCard")

.forEach(card=>{

card.onclick=()=>{

window.location.href=

`chat.html?chat=${card.dataset.id}`;

};

});

}

if(newStartupBtn){

newStartupBtn.onclick=()=>{

window.location.href="chat.html";

};

}

if(openStudioBtn){

openStudioBtn.onclick=()=>{

window.location.href="chat.html";

};

}