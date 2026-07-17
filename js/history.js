import { auth, db } from "../firebase/config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
collection,
query,
orderBy,
getDocs,
doc,
deleteDoc,
updateDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

onAuthStateChanged(auth, async(user)=>{

if(!user)return;

const historyList=document.getElementById("historyList");

if(!historyList)return;

loadHistory(user);

});

async function loadHistory(user){

const historyList=document.getElementById("historyList");

historyList.innerHTML="";

const snapshot=await getDocs(

query(

collection(db,"users",user.uid,"chats"),

orderBy("updatedAt","desc")

)

);

if(snapshot.empty){

historyList.innerHTML=`

<div class="resultCard">

🚀 No startup history yet.

</div>

`;

return;

}

snapshot.forEach(docSnap=>{

const chat=docSnap.data();

const card=document.createElement("div");

card.className="resultCard startupCard";

card.dataset.id=docSnap.id;

const date=chat.updatedAt
?chat.updatedAt.toDate().toLocaleString()
:"Just now";

card.innerHTML=`

<h3>${chat.title||"Untitled Startup"}</h3>

<p>${date}</p>

<div class="historyActions">

<button class="renameBtn">

✏ Rename

</button>

<button class="deleteBtn">

🗑 Delete

</button>

</div>

`;

card.onclick=()=>{

window.location.href=`chat.html?chat=${docSnap.id}`;

};

card.querySelector(".renameBtn").onclick=async(e)=>{

e.stopPropagation();

const name=prompt(

"Rename Startup",

chat.title

);

if(!name)return;

await updateDoc(

doc(

db,

"users",

user.uid,

"chats",

docSnap.id

),

{

title:name

}

);

loadHistory(user);

};

card.querySelector(".deleteBtn").onclick=async(e)=>{

e.stopPropagation();

if(!confirm("Delete this startup?"))return;

await deleteDoc(

doc(

db,

"users",

user.uid,

"chats",

docSnap.id

)

);

loadHistory(user);

};

historyList.appendChild(card);

});

}