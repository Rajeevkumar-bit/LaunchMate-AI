import { auth } from "../firebase/config.js";

import {
signOut
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

const profileBtn=document.getElementById("profileBtn");

const profileMenu=document.getElementById("profileMenu");

const logoutBtn=document.getElementById("logoutBtn");

const settingsBtn=document.getElementById("settingsBtn");

const upgradeBtn=document.getElementById("upgradeBtn");

const profileHeader=document.getElementById("profileHeader");

const menuImage=document.getElementById("menuImage");

const menuName=document.getElementById("menuName");

if(profileBtn&&profileMenu){

profileBtn.onclick=(e)=>{

e.stopPropagation();

profileMenu.classList.toggle("show");

};

profileMenu.onclick=(e)=>{

e.stopPropagation();

};

document.addEventListener("click",()=>{

profileMenu.classList.remove("show");

});

}

if(logoutBtn){

logoutBtn.onclick=async()=>{

await signOut(auth);

window.location.href="/";

};

}

if(settingsBtn){

settingsBtn.onclick=()=>{

window.location.href="settings.html";

};

}

if(upgradeBtn){

upgradeBtn.onclick=()=>{

window.location.href="premium.html";

};

}

if(profileHeader){

profileHeader.onclick=()=>{

window.location.href="account.html";

};

}

if(menuImage){

menuImage.onclick=()=>{

window.location.href="account.html";

};

}

if(menuName){

menuName.onclick=()=>{

window.location.href="account.html";

};

}