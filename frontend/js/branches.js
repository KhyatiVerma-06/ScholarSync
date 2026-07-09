/**
 * ==========================================
 * ScholarSync Branch Module
 * frontend/js/branches.js
 * ==========================================
 */

import api from "./api.js";
import UI from "./ui.js";
import Utils from "./utils.js";

let branches = [];

let currentBranch = null;

let currentCourse = null;

const container = document.getElementById("container");

const title = document.getElementById("title");

/* ==========================================
   Set Current Course
========================================== */

export function setCourse(courseId){

    currentCourse = courseId;

}

/* ==========================================
   Load Branches
========================================== */

export async function loadBranches(courseId){

    currentCourse = courseId;

    title.textContent = "Branches";

    UI.showLoader();

    try{

        branches = await api.get(`/branch/${courseId}`);

        render(branches);

    }

    catch(error){

        UI.toast(error.message,"error");

    }

    finally{

        UI.hideLoader();

    }

}

/* ==========================================
   Render
========================================== */

function render(data){

    if(data.length===0){

        UI.empty(

            container,

            "fas fa-code-branch",

            "No Branches",

            "Create your first branch."

        );

        return;

    }

    container.innerHTML="";

    data.forEach(branch=>{

        const card=document.createElement("div");

        card.className="card";

        card.innerHTML=`

        <button class="delete-btn">

            <i class="fas fa-trash"></i>

        </button>

        <h3>${branch.name}</h3>

        <p>

            Student Management

        </p>

        <br>

        <div class="buttons">

            <button class="btn open">

                Open

            </button>

            <button class="btn secondary edit">

                Edit

            </button>

        </div>

        `;

        card.querySelector(".open")

        .onclick=()=>{

            window.dispatchEvent(

                new CustomEvent(

                    "branch:selected",

                    {

                        detail:branch

                    }

                )

            );

        };

        card.querySelector(".edit")

        .onclick=()=>{

            edit(branch);

        };

        card.querySelector(".delete-btn")

        .onclick=()=>{

            remove(branch._id);

        };

        container.appendChild(card);

    });

}

/* ==========================================
   Create
========================================== */

export async function create(){

    const name=

    document.getElementById("branchName")

    .value.trim();

    if(!name){

        UI.toast(

            "Enter Branch Name",

            "warning"

        );

        return;

    }

    try{

        UI.showLoader();

        await api.post(

            "/branch",

            {

                name,

                courseId:currentCourse

            }

        );

        UI.toast(

            "Branch Added",

            "success"

        );

        UI.closeModal("branchModal");

        loadBranches(currentCourse);

    }

    catch(error){

        UI.toast(

            error.message,

            "error"

        );

    }

    finally{

        UI.hideLoader();

    }

}

/* ==========================================
   Edit
========================================== */

function edit(branch){

    currentBranch=branch._id;

    document.getElementById("branchName").value=

    branch.name;

    UI.openModal("branchModal");

}

/* ==========================================
   Update
========================================== */

export async function update(){

    const name=

    document.getElementById("branchName")

    .value;

    try{

        UI.showLoader();

        await api.put(

            `/branch/${currentBranch}`,

            {

                name

            }

        );

        UI.toast(

            "Branch Updated",

            "success"

        );

        UI.closeModal(

            "branchModal"

        );

        loadBranches(currentCourse);

    }

    catch(error){

        UI.toast(

            error.message,

            "error"

        );

    }

    finally{

        UI.hideLoader();

    }

}

/* ==========================================
   Delete
========================================== */

export async function remove(id){

    if(

        !UI.confirm(

            "Delete Branch?"

        )

    )

    return;

    try{

        UI.showLoader();

        await api.delete(

            `/branch/${id}`

        );

        UI.toast(

            "Branch Deleted",

            "success"

        );

        loadBranches(currentCourse);

    }

    catch(error){

        UI.toast(

            error.message,

            "error"

        );

    }

    finally{

        UI.hideLoader();

    }

}

/* ==========================================
   Search
========================================== */

export function search(keyword){

    render(

        Utils.search(

            branches,

            keyword,

            ["name"]

        )

    );

}

/* ==========================================
   Getters
========================================== */

export function getBranches(){

    return branches;

}

export function getCurrentBranch(){

    return currentBranch;

}

export default{

    loadBranches,

    create,

    update,

    remove,

    search,

    getBranches,

    getCurrentBranch,

    setCourse

};