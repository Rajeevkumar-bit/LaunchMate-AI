const dashboardSearch = document.getElementById("dashboardSearch");
const searchResults = document.getElementById("searchResults");

if (dashboardSearch && searchResults) {

    // KEEP ALL YOUR EXISTING SEARCH CODE HERE

}

const dashboardItems=[

{
name:"Dashboard",
action:()=>window.scrollTo({
top:0,
behavior:"smooth"
})
},

{
name:"Create Startup",
action:()=>document.getElementById("newStartupBtn")?.click()
},

{
name:"Open Studio",
action:()=>document.getElementById("openStudioBtn")?.click()
},

{
name:"Quick Actions",
action:()=>document.querySelector(".quickSection")?.scrollIntoView({
behavior:"smooth"
})
},

{
name:"AI Activity",
action:()=>document.querySelector(".analyticsSection")?.scrollIntoView({
behavior:"smooth"
})
},

{
name:"Notifications",
action:()=>document.querySelector(".bottomGrid")?.scrollIntoView({
behavior:"smooth"
})
},

{
name:"Profile",
action:()=>document.getElementById("profileBtn")?.click()
}

];

dashboardSearch.addEventListener("input",()=>{

const value=dashboardSearch.value.toLowerCase().trim();

searchResults.innerHTML="";

if(value===""){

searchResults.style.display="none";

return;

}

dashboardItems

.filter(item=>

item.name.toLowerCase().includes(value)

)

.forEach(item=>{

const div=document.createElement("div");

div.className="searchItem";

div.innerHTML=item.name;

div.onclick=()=>{

item.action();

dashboardSearch.value="";

searchResults.style.display="none";

};

searchResults.appendChild(div);

});

searchResults.style.display="block";

});

document.addEventListener("click",(e)=>{

if(!dashboardSearch.contains(e.target)&&
!searchResults.contains(e.target)){

searchResults.style.display="none";

}

});