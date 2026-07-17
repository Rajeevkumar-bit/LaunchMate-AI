const routes={

studioBtn:"chat.html",

projectsBtn:"projects.html",

templatesBtn:"templates.html",

brandBtn:"brandkit.html",

domainsBtn:"domains.html",

analyticsBtn:"analytics.html",

sidebarUpgradeBtn:"premium.html"

};

Object.entries(routes).forEach(([id,page])=>{

const btn=document.getElementById(id);

if(!btn)return;

btn.onclick=()=>{

window.location.href=page;

};

});