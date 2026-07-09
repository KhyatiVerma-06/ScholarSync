/**
 * ==========================================
 * ScholarSync Student Module
 * students.js
 * ==========================================
 */

import api from "./api.js";
import UI from "./ui.js";
import Utils from "./utils.js";

let students = [];

let currentStudent = null;

let currentBranch = null;

const container = document.getElementById("container");

const title = document.getElementById("title");

const searchInput = document.querySelector(".search-box input");

/* ==========================================
   Set Current Branch
========================================== */

export function setBranch(branchId){

    currentBranch = branchId;

}

/* ==========================================
   Load Students
========================================== */

export async function loadStudents(branchId){

    currentBranch = branchId;

    title.textContent = "Students";

    UI.showLoader();

    try{

        students = await api.get(`/student/${branchId}`);

        renderStudents(students);

    }

    catch(error){

        console.error(error);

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
   Render Students
========================================== */

function renderStudents(data){

    if(data.length===0){

        UI.empty(

            container,

            "fas fa-user-graduate",

            "No Students",

            "Add your first student."

        );

        return;

    }

    container.innerHTML = `

    <div class="table">

        <div class="row header">

            <div>Name</div>

            <div>Email</div>

            <div>Phone</div>

            <div>Action</div>

        </div>

    </div>

    `;

    const table =

    container.querySelector(".table");

    data.forEach(student=>{

        table.innerHTML += `

        <div class="row">

            <div>

                ${student.name}

            </div>

            <div>

                ${student.email}

            </div>

            <div>

                ${student.phone}

            </div>

            <div style="display:flex;gap:8px;">

                <button

                class="btn edit">

                Edit

                </button>

                <button

                class="delete-btn">

                <i class="fas fa-trash"></i>

                </button>

            </div>

        </div>

        `;

    });

    attachEvents();

}

/* ==========================================
   Events
========================================== */

function attachEvents(){

    const editButtons =

    document.querySelectorAll(".edit");

    const deleteButtons =

    document.querySelectorAll(".delete-btn");

    editButtons.forEach((button,index)=>{

        button.onclick=()=>{

            editStudent(

                students[index]

            );

        };

    });

    deleteButtons.forEach((button,index)=>{

        button.onclick=()=>{

            deleteStudent(

                students[index]._id

            );

        };

    });

}

/* ==========================================
   Search
========================================== */

export function search(keyword){

    const filtered =

    Utils.search(

        students,

        keyword,

        [

            "name",

            "email",

            "phone"

        ]

    );

    renderStudents(filtered);

}

/* ==========================================
   Search Listener
========================================== */

if(searchInput){

    searchInput.addEventListener(

        "input",

        e=>{

            search(

                e.target.value

            );

        }

    );

}

/* ==========================================
   Getters
========================================== */

export function getStudents(){

    return students;

}

export function getCurrentStudent(){

    return currentStudent;

}

export function getCurrentBranch(){

    return currentBranch;

}
/* ==========================================
   ADD STUDENT
========================================== */

export function openAddStudent(){

    currentStudent = null;

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("address").value = "";

    const image = document.getElementById("studentImage");

    if(image){

        image.src = "images/default-user.png";

    }

    UI.openModal("modal");

}

/* ==========================================
   VALIDATION
========================================== */

function validateStudent(){

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    if(name.length < 3){

        UI.toast("Student name is required","warning");

        return false;

    }

    if(!Utils.isEmail(email)){

        UI.toast("Enter valid email","warning");

        return false;

    }

    if(!Utils.isPhone(phone)){

        UI.toast("Enter valid phone number","warning");

        return false;

    }

    return true;

}

/* ==========================================
   SAVE STUDENT
========================================== */

export async function saveStudent(){

    if(!validateStudent())

    return;

    const student = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        address: document.getElementById("address").value,

        branchId: currentBranch

    };

    try{

        UI.showLoader();

        await api.post("/student",student);

        UI.toast("Student Added","success");

        UI.closeModal("modal");

        loadStudents(currentBranch);

    }

    catch(error){

        console.error(error);

        UI.toast(error.message,"error");

    }

    finally{

        UI.hideLoader();

    }

}

/* ==========================================
   EDIT
========================================== */

function editStudent(student){

    currentStudent = student._id;

    document.getElementById("name").value = student.name;

    document.getElementById("email").value = student.email;

    document.getElementById("phone").value = student.phone;

    document.getElementById("address").value =

    student.address || "";

    const image = document.getElementById("studentImage");

    if(image){

        image.src = student.photo ||

        "images/default-user.png";

    }

    UI.openModal("modal");

}

/* ==========================================
   UPDATE
========================================== */

export async function updateStudent(){

    if(!validateStudent())

    return;

    const student = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        address: document.getElementById("address").value

    };

    try{

        UI.showLoader();

        await api.put(

            `/student/${currentStudent}`,

            student

        );

        UI.toast(

            "Student Updated",

            "success"

        );

        UI.closeModal("modal");

        loadStudents(currentBranch);

    }

    catch(error){

        console.error(error);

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
   PHOTO PREVIEW
========================================== */

const photoInput =

document.getElementById("photo");

if(photoInput){

photoInput.addEventListener("change",e=>{

const file = e.target.files[0];

if(!file) return;

const reader = new FileReader();

reader.onload = function(){

const image =

document.getElementById("studentImage");

if(image){

image.src = reader.result;

}

}

reader.readAsDataURL(file);

});

}
/* ==========================================
   DELETE STUDENT
========================================== */

async function deleteStudent(id){

    const confirmDelete = UI.confirm(
        "Delete this student?"
    );

    if(!confirmDelete) return;

    try{

        UI.showLoader();

        await api.delete(`/student/${id}`);

        UI.toast(
            "Student Deleted",
            "success"
        );

        loadStudents(currentBranch);

        updateStatistics();

    }

    catch(error){

        console.error(error);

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
   EXPORT CSV
========================================== */

export function exportCSV(){

    const rows = [

        ["Name","Email","Phone","Address"]

    ];

    students.forEach(student=>{

        rows.push([

            student.name,

            student.email,

            student.phone,

            student.address || ""

        ]);

    });

    Utils.downloadCSV(

        rows,

        "students.csv"

    );

}

/* ==========================================
   EXPORT JSON
========================================== */

export function exportJSON(){

    Utils.downloadJSON(

        students,

        "students.json"

    );

}

/* ==========================================
   TOTAL STUDENTS
========================================== */

export function totalStudents(){

    return students.length;

}

/* ==========================================
   UPDATE DASHBOARD COUNTERS
========================================== */

export function updateStatistics(){

    const total = students.length;

    const card = document.getElementById(

        "studentCount"

    );

    if(card){

        UI.animateCounter(

            card,

            total

        );

    }

    const side = document.getElementById(

        "studentCountSide"

    );

    if(side){

        UI.animateCounter(

            side,

            total

        );

    }

}

/* ==========================================
   VIEW STUDENT
========================================== */

export function viewStudent(id){

    const student = students.find(

        s=>s._id===id

    );

    if(!student) return;

    UI.toast(

        `Student : ${student.name}`,

        "success"

    );

}

/* ==========================================
   REFRESH
========================================== */

export async function refresh(){

    if(currentBranch){

        await loadStudents(

            currentBranch

        );

    }

}

/* ==========================================
   DEFAULT EXPORT
========================================== */

export default{

    loadStudents,

    openAddStudent,

    saveStudent,

    updateStudent,

    refresh,

    search,

    exportCSV,

    exportJSON,

    getStudents,

    totalStudents,

    updateStatistics,

    viewStudent,

    getCurrentBranch

};