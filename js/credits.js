import { auth, db } from "../firebase/config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
doc,
getDoc,
updateDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const credits=document.getElementById("credits");
const creditFill=document.getElementById("creditFill");
const resetTimer=document.getElementById("resetTimer");

onAuthStateChanged(auth,async(user)=>{

if(!user)return;

const ref=doc(db,"users",user.uid);

const snap=await getDoc(ref);

if(!snap.exists())return;

const data=snap.data();

const today=new Date().toISOString().split("T")[0];

if(data.lastCreditReset!==today){

await updateDoc(ref,{

credits:10,

lastCreditReset:today

});

data.credits=10;

}

updateCredits(data);

});

function updateCredits(user){

if(!credits)return;

credits.innerHTML=user.premium?"∞":`${user.credits}/10`;

if(creditFill){

creditFill.style.width=`${user.credits*10}%`;

}

if(user.credits<=2){

credits.style.color="#ef4444";

}

else if(user.credits<=5){

credits.style.color="#facc15";

}

else{

credits.style.color="#22c55e";

}

}

function timer(){

if(!resetTimer)return;

const now=new Date();

const tomorrow=new Date();

tomorrow.setHours(24,0,0,0);

const diff=tomorrow-now;

const h=String(Math.floor(diff/3600000)).padStart(2,"0");

const m=String(Math.floor((diff%3600000)/60000)).padStart(2,"0");

const s=String(Math.floor((diff%60000)/1000)).padStart(2,"0");

resetTimer.innerHTML=`${h}:${m}:${s}`;

}

timer();

setInterval(timer,1000);