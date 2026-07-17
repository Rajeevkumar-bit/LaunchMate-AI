import { auth, db } from "../firebase/config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// ================= USER =================

onAuthStateChanged(auth,async(user)=>{

if(!user){

location="/";

return;

}

const snap=await getDoc(

doc(db,"users",user.uid)

);

const data=snap.data();

// Already Premium

if(data.premium){

const btn=document.getElementById("buyPremiumBtn");

if(btn){

btn.innerHTML="👑 You are Premium";

btn.disabled=true;

btn.style.opacity=".7";

}

}

});

// ================= CLOSE =================

const closeBtn=document.getElementById("closePremium");

if(closeBtn){

closeBtn.onclick=()=>{

location="dashboard.html";

};

}

// ================= HERO UPGRADE =================

const hero=document.getElementById("upgradeNowHero");

if(hero){

hero.onclick=()=>{

document

.getElementById("pricingSection")

.scrollIntoView({

behavior:"smooth"

});

};

}

// ================= COMPARE =================

const compare=document.getElementById("compareBtn");

if(compare){

compare.onclick=()=>{

document

.getElementById("pricingSection")

.scrollIntoView({

behavior:"smooth"

});

};

}

// ================= BOTTOM CTA =================

const bottom=document.getElementById("bottomUpgradeBtn");

if(bottom){

bottom.onclick=()=>{

document

.getElementById("pricingSection")

.scrollIntoView({

behavior:"smooth"

});

};

}

// ================= BUY =================

const buy=document.getElementById("buyPremiumBtn");

if(buy){

buy.onclick=()=>{

alert(

"💳 Razorpay integration will be connected next."

);

};

}

// ================= FLOAT ANIMATION =================

document.querySelectorAll(

".featureCard,.reviewCard,.statCard"

).forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-8px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});