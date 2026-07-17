import {auth,db}
from "../firebase/config.js";

import{
onAuthStateChanged,
signOut
}
from
"https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import{
doc,
getDoc,
updateDoc
}
from
"https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const img=document.getElementById("profileImage");
const name=document.getElementById("profileName");
const email=document.getElementById("profileEmail");
const input=document.getElementById("nameInput");

onAuthStateChanged(auth,async(user)=>{

if(!user){

location="/";

return;

}

const snap=await getDoc(

doc(db,"users",user.uid)

);

const data=snap.data();

name.innerHTML=data.name;

email.innerHTML=data.email;

input.value=data.name;

if(data.photo){

img.src=data.photo;

}

});

saveName.onclick=async()=>{

await updateDoc(

doc(db,"users",auth.currentUser.uid),

{

name:input.value

}

);

alert("Name Updated");

location.reload();

};

logoutBtn.onclick=async()=>{

await signOut(auth);

location="/";

};

dashboardBtn.onclick=()=>location="dashboard.html";

studioBtn.onclick=()=>location="studio.html";

projectsBtn.onclick=()=>location="projects.html";