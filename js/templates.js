document.querySelectorAll(".template").forEach(card=>{

card.onclick=()=>{

location.href=

`chat.html?template=${encodeURIComponent(card.dataset.template)}`;

};

});

dashboardBtn.onclick=()=>location="dashboard.html";

studioBtn.onclick=()=>location="studio.html";

projectsBtn.onclick=()=>location="projects.html";