// =========================
// LaunchMate Dashboard
// =========================

// Lucide Icons
if (window.lucide) {
    lucide.createIcons();
}
// =========================
// Top Navigation
// =========================

const pageRoutes = {

"Dashboard":"dashboard.html",

"CRM":"crm.html",

"AI IVR":"ivr.html",

"AI Studio":"website.html",

"Projects":"projects.html",

"Analytics":"analytics.html"

};

document.querySelectorAll(".navItem").forEach(item=>{

item.addEventListener("click",()=>{

const text=item.querySelector("span").innerText.trim();

if(pageRoutes[text]){

window.location.href=pageRoutes[text];

}

});

});

// -------------------------
// Buttons
// -------------------------

document.querySelectorAll("button").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-3px)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "";

    });

});

// -------------------------
// Fake CRM Counter
// -------------------------

let leads = 248;

setInterval(() => {

    const cards = document.querySelectorAll(".card h2");

    if (cards.length > 0) {

        leads++;

        cards[0].textContent = leads;

    }

}, 15000);

// -------------------------
// AI IVR Status
// -------------------------

const online = document.querySelector(".online");

if (online) {

    const colors = [
        "#22c55e",
        "#2563eb",
        "#7c3aed"
    ];

    let i = 0;

    setInterval(() => {

        online.style.background = colors[i];

        i++;

        if (i >= colors.length)
            i = 0;

    }, 2500);

}

// -------------------------
// Generate Button
// -------------------------

const generateBtn = document.querySelector(".generateBtn");

const promptBox = document.querySelector("#aiPrompt");

if (generateBtn) {

    generateBtn.addEventListener("click", () => {

        const value = promptBox.value.trim();

        if (value === "") {

            alert("Enter your startup idea first.");

            return;

        }

        generateBtn.innerHTML = "Generating...";

        setTimeout(() => {

            generateBtn.innerHTML = "Generate";

            alert(
                "AI response will be connected to Gemini/OpenAI in the next step."
            );

        }, 1800);

    });

}

// -------------------------
// Project Hover
// -------------------------

document.querySelectorAll(".project").forEach(project => {

    project.addEventListener("mouseenter", () => {

        project.style.transform = "translateX(8px)";

    });

    project.addEventListener("mouseleave", () => {

        project.style.transform = "";

    });

});

// -------------------------
// Quick Launch
// -------------------------

// -------------------------
// Quick Launch
// -------------------------

const quickRoutes = {

    Startup: "startup.html",

    Website: "website.html",

    Logo: "logo.html",

    "Pitch Deck": "pitchdeck.html",

    Email: "email.html",

    Marketing: "marketing.html"

};

document.querySelectorAll(".quick").forEach(card=>{

card.addEventListener("click",()=>{

const name=card.querySelector("span").innerText.trim();

if(quickRoutes[name]){

window.location.href=quickRoutes[name];

}

});

});

// -------------------------
// Module Buttons
// -------------------------

// -------------------------
// Module Buttons
// -------------------------

document.querySelectorAll(".module button").forEach(btn=>{

btn.addEventListener("click",()=>{

const text=btn.innerText.trim();

switch(text){

case "Open CRM":

window.location.href="crm.html";

break;

case "Configure":

window.location.href="ivr.html";

break;

}

});

});
// -------------------------
// Credits Animation
// -------------------------

const credits = document.querySelector(".credits b");

// -------------------------
// Floating Background
// -------------------------

document.addEventListener("mousemove", e => {

    const glow1 = document.querySelector(".one");

    const glow2 = document.querySelector(".two");

    if (!glow1 || !glow2) return;

    glow1.style.transform =
        `translate(${e.clientX/60}px,${e.clientY/60}px)`;

    glow2.style.transform =
        `translate(${-e.clientX/70}px,${-e.clientY/70}px)`;

});

// -------------------------
// Welcome Message
// -------------------------

const hour = new Date().getHours();

let greeting = "Welcome";

if (hour < 12)
    greeting = "Good Morning";

else if (hour < 17)
    greeting = "Good Afternoon";

else
    greeting = "Good Evening";

console.log(greeting + " Rajeev 🚀");

// -------------------------
// Hero Buttons
// -------------------------

document.querySelector(".primary")?.addEventListener("click",()=>{

window.location.href="startup.html";

});

document.querySelector(".secondary")?.addEventListener("click",()=>{

window.location.href="website.html";

});
document.getElementById("notificationBtn")?.addEventListener("click",()=>{

window.location.href="notifications.html";

});
document.querySelector(".avatar")?.addEventListener("click",()=>{

window.location.href="profile.html";

});