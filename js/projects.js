import { auth, db } from "../firebase/config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    deleteDoc,
    updateDoc,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const list = document.getElementById("projectList");
const search = document.getElementById("searchProject");
const backBtn = document.getElementById("backBtn");

let projects = [];

if(backBtn){

    backBtn.onclick=()=>{

        window.location.href="dashboard.html";

    };

}

onAuthStateChanged(auth, async(user)=>{

    if(!user){

        window.location.href="/";
        return;

    }

    const snap=await getDocs(

        query(

            collection(db,"users",user.uid,"chats"),

            orderBy("updatedAt","desc")

        )

    );

    projects=[];

    snap.forEach(d=>{

        projects.push({

            id:d.id,
            ...d.data()

        });

    });

    render(projects);

});

function render(data){

    list.innerHTML="";

    if(data.length===0){

        list.innerHTML=`

        <div class="emptyProjects">

            🚀 No Projects Found

        </div>

        `;

        return;

    }

    data.forEach(chat=>{

        const date = chat.updatedAt
        ? chat.updatedAt.toDate().toLocaleString()
        : "Just now";

        list.innerHTML += `

        <div class="projectCard">

            <div class="projectLeft">

                <div class="projectIcon">

                    🚀

                </div>

                <div class="projectInfo">

                    <h2>${chat.title}</h2>

                    <p>${date}</p>

                    <div class="actions">

                        <button
                        class="openBtn"
                        data-id="${chat.id}">

                            Open

                        </button>

                        <button
                        class="renameBtn"
                        data-id="${chat.id}"
                        data-title="${chat.title}">

                            Rename

                        </button>

                        <button
                        class="deleteBtn"
                        data-id="${chat.id}">

                            Delete

                        </button>

                    </div>

                </div>

            </div>

        </div>

        `;

    });

    attachEvents();

}

function attachEvents(){

    document.querySelectorAll(".openBtn").forEach(btn=>{

        btn.onclick=(e)=>{

            e.stopPropagation();

            window.location.href=
            `chat.html?chat=${btn.dataset.id}`;

        };

    });

    document.querySelectorAll(".renameBtn").forEach(btn=>{

        btn.onclick=async(e)=>{

            e.stopPropagation();

            const title=prompt(

                "Rename Project",

                btn.dataset.title

            );

            if(!title) return;

            await updateDoc(

                doc(

                    db,

                    "users",

                    auth.currentUser.uid,

                    "chats",

                    btn.dataset.id

                ),

                {

                    title:title

                }

            );

            location.reload();

        };

    });

    document.querySelectorAll(".deleteBtn").forEach(btn=>{

        btn.onclick=async(e)=>{

            e.stopPropagation();

            if(!confirm("Delete this project?"))

            return;

            await deleteDoc(

                doc(

                    db,

                    "users",

                    auth.currentUser.uid,

                    "chats",

                    btn.dataset.id

                )

            );

            location.reload();

        };

    });

}

if(search){

    search.addEventListener("input",()=>{

        const value=search.value.toLowerCase();

        render(

            projects.filter(project=>

                (project.title||"")

                .toLowerCase()

                .includes(value)

            )

        );

    });

}