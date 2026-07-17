import { auth, db } from "../firebase/config.js";

import {
    doc,
    getDoc,
    updateDoc,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const btn = document.getElementById("generate");

if (btn) {

btn.onclick = async () => {

    const user = auth.currentUser;

    if (!user) {

        alert("Please login first.");

        return;

    }

    const idea = document.getElementById("idea").value.trim();

    if (!idea) {

        alert("Enter a startup idea.");

        return;

    }

    const userRef = doc(db, "users", user.uid);

    const userSnap = await getDoc(userRef);

    const userData = userSnap.data();

    if (!userData.premium && userData.credits <= 0) {

        alert("No credits remaining.");

        return;

    }

    const output = document.getElementById("output");

    output.innerHTML = `

<div class="loading">

⏳ Generating Startup...

</div>

`;

    try {

        const response = await fetch("/api/generate", {

            method: "POST",

            headers: {

                "Content-Type":"application/json"

            },

            body: JSON.stringify({

                idea

            })

        });

        const data = await response.json();

        const aiText = data.text || data.error;

        output.innerHTML = `

<div class="resultCard">

<h2>🚀 LaunchMate AI</h2>

<pre>${aiText}</pre>

<button id="copyBtn">

📋 Copy

</button>

<button id="pdfBtn">

📄 PDF

</button>

</div>

`;

        document.getElementById("copyBtn").onclick=()=>{

            navigator.clipboard.writeText(aiText);

            alert("Copied!");

        };

        document.getElementById("pdfBtn").onclick=()=>{

            const { jsPDF } = window.jspdf;

            const pdf=new jsPDF();

            pdf.setFontSize(18);

            pdf.text("LaunchMate AI",20,20);

            pdf.setFontSize(11);

            const lines=pdf.splitTextToSize(aiText,170);

            pdf.text(lines,20,35);

            pdf.save("LaunchMateAI.pdf");

        };

        //-----------------------------------
        // Save History
        //-----------------------------------

        await addDoc(

            collection(db,"users",user.uid,"history"),

            {

                title:idea,

                result:aiText,

                createdAt:serverTimestamp()

            }

        );

        //-----------------------------------
        // Reduce Credits
        //-----------------------------------

        if(!userData.premium){

            await updateDoc(userRef,{

                credits:userData.credits-1

            });

        }

        alert("Startup Saved!");

        location.reload();

    }

    catch(err){

        console.log(err);

        output.innerHTML=`

<div class="resultCard">

<h2>Error</h2>

<p>${err.message}</p>

</div>

`;

    }

};

}

const workspaceBtn = document.getElementById("openWorkspace");

if(workspaceBtn){

workspaceBtn.onclick=()=>{

window.location.href="chat.html";

};

}
const terminal=document.getElementById("terminalOutput");

if(terminal){

const steps=[

"🤖 Initializing AI...",

"🧠 Understanding startup idea...",

"🏷 Creating startup name...",

"🎨 Designing logo...",

"🌐 Building website...",

"📈 Preparing marketing plan...",

"💰 Revenue model ready...",

"✅ Startup launched successfully."

];

let i=0;

setInterval(()=>{

terminal.innerHTML+="<p>"+steps[i]+"</p>";

terminal.scrollTop=terminal.scrollHeight;

i++;

if(i>=steps.length){

terminal.innerHTML="";

i=0;

}

},1800);

}
window.addEventListener("load",()=>{

setTimeout(()=>{

const loader=document.getElementById("loader");

loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},700);

},2200);

});
import { login } from "./auth.js";

document.getElementById("loginBtn").onclick = login;

document.getElementById("googleLogin").onclick = login;

document.getElementById("startBtn").onclick = login;
const demo=document.getElementById("demoModal");

document.getElementById("watchDemo").onclick=()=>{

demo.style.display="flex";

}

document.getElementById("closeDemo").onclick=()=>{

demo.style.display="none";

}
document.querySelectorAll(".faqQuestion").forEach(btn=>{

btn.onclick=()=>{

const ans=btn.nextElementSibling;

const open=ans.style.display==="block";

document.querySelectorAll(".faqAnswer").forEach(a=>a.style.display="none");

document.querySelectorAll(".faqQuestion span").forEach(s=>s.innerHTML="+");

if(!open){

ans.style.display="block";

btn.querySelector("span").innerHTML="−";

}

};

});