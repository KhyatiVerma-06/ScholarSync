/**
 * ==========================================
 * ScholarSync Courses Module
 * frontend/js/courses.js
 * ==========================================
 */

import api from "./api.js";
import UI from "./ui.js";
import Utils from "./utils.js";

let courses = [];
let currentCourseId = null;

const container = document.getElementById("container");
const title = document.getElementById("title");

/* ==========================================
   Load Courses
========================================== */

export async function loadCourses() {

    title.textContent = "Courses";

    UI.showLoader();

    try {

        courses = await api.get("/course");

        renderCourses(courses);

    } catch (error) {

        UI.toast(error.message, "error");

    } finally {

        UI.hideLoader();

    }

}

/* ==========================================
   Render
========================================== */

export function renderCourses(data) {

    if (!data.length) {

        UI.empty(

            container,

            "fas fa-book-open",

            "No Courses",

            "Create your first course."

        );

        return;

    }

    container.innerHTML = "";

    data.forEach(course => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <button class="delete-btn">

                <i class="fas fa-trash"></i>

            </button>

            <h3>${course.name}</h3>

            <p>${course.description || "No description"}</p>

            <small>

                Duration :

                ${course.duration || "N/A"}

            </small>

            <br><br>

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

            .onclick = () => {

                window.dispatchEvent(

                    new CustomEvent(

                        "course:selected",

                        {

                            detail: course

                        }

                    )

                );

            };

        card.querySelector(".edit")

            .onclick = () => {

                openEdit(course);

            };

        card.querySelector(".delete-btn")

            .onclick = () => {

                remove(course._id);

            };

        container.appendChild(card);

    });

}

/* ==========================================
   Create
========================================== */

export async function create(data) {

    try {

        UI.showLoader();

        await api.post("/course", data);

        UI.toast(

            "Course Added",

            "success"

        );

        closeModal();

        loadCourses();

    }

    catch (error) {

        UI.toast(

            error.message,

            "error"

        );

    }

    finally {

        UI.hideLoader();

    }

}

/* ==========================================
   Edit
========================================== */

function openEdit(course) {

    currentCourseId = course._id;

    document.getElementById("courseName").value =

        course.name;

    document.getElementById("duration").value =

        course.duration || "";

    document.getElementById("courseDescription").value =

        course.description || "";

    UI.openModal("courseModal");

}

/* ==========================================
   Update
========================================== */

export async function update() {

    const data = {

        name:

            document.getElementById("courseName").value,

        duration:

            document.getElementById("duration").value,

        description:

            document.getElementById("courseDescription").value

    };

    try {

        UI.showLoader();

        await api.put(

            `/course/${currentCourseId}`,

            data

        );

        UI.toast(

            "Course Updated",

            "success"

        );

        UI.closeModal("courseModal");

        loadCourses();

    }

    catch (error) {

        UI.toast(

            error.message,

            "error"

        );

    }

    finally {

        UI.hideLoader();

    }

}

/* ==========================================
   Delete
========================================== */

export async function remove(id) {

    const ok = UI.confirm(

        "Delete this course?"

    );

    if (!ok) return;

    try {

        UI.showLoader();

        await api.delete(`/course/${id}`);

        UI.toast(

            "Course Deleted",

            "success"

        );

        loadCourses();

    }

    catch (error) {

        UI.toast(

            error.message,

            "error"

        );

    }

    finally {

        UI.hideLoader();

    }

}

/* ==========================================
   Search
========================================== */

export function searchCourses(keyword) {

    const filtered = Utils.search(

        courses,

        keyword,

        ["name", "description"]

    );

    renderCourses(filtered);

}

/* ==========================================
   Getters
========================================== */

export function getCourses() {

    return courses;

}

export function getCurrentCourse() {

    return currentCourseId;

}