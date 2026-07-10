// ===============================================
// ScholarSync Dashboard
// Version 2.0
// ===============================================

// ==============================
// API CONFIGURATION
// ==============================

const API = "https://scholarsync-backend-c15n.onrender.com/api";

// // ==============================
// // AUTHENTICATION
// // ==============================

const container = document.getElementById("container");
const title = document.getElementById("title");

const profileName = document.getElementById("profileName");
const token = localStorage.getItem("scholarsync_token");

let savedUser = null;

try {
    savedUser = JSON.parse(localStorage.getItem("scholarsync_user") || "null");
} catch (error) {
    savedUser = null;
}

if (!token) {
    window.location.href = "login.html";
}

if (savedUser?.name && profileName) {
    profileName.textContent = savedUser.name;
}

// ==============================
// DOM ELEMENTS
// ==============================

const studentCount = document.getElementById("studentCount");
const courseCount = document.getElementById("courseCount");
const branchCount = document.getElementById("branchCount");

const studentCountSide = document.getElementById("studentCountSide");
const courseCountSide = document.getElementById("courseCountSide");
const branchCountSide = document.getElementById("branchCountSide");


const searchInput = document.getElementById("searchInput");
// Student Modal

const studentModal = document.getElementById("modal");

// Course Modal

const courseModal = document.getElementById("courseModal");

// Branch Modal

const branchModal = document.getElementById("branchModal");

// Loading Screen

const loading = document.getElementById("loading");

// Toast Container

const toastContainer =
    document.getElementById("toastContainer");

// ==============================
// GLOBAL VARIABLES
// ==============================

let currentCourse = null;

let currentBranch = null;

let courses = [];

let branches = [];

let students = [];

let historyStack = [];

let analyticsData = {};

let currentPage = "dashboard";
// ==============================
// LOADING
// ==============================

function showLoading() {

    loading.style.display = "flex";

}

function hideLoading() {

    loading.style.display = "none";

}

// ==============================
// TOAST
// ==============================

function toast(message, type = "success") {

    const div = document.createElement("div");

    div.className = `toast ${type}`;

    div.innerHTML = message;

    toastContainer.appendChild(div);

    setTimeout(() => {

        div.remove();

    }, 3000);

}

// ==============================
// COUNTER ANIMATION
// ==============================

function animateCounter(element, value) {

    let current = 0;

    const speed = Math.ceil(value / 40);

    const timer = setInterval(() => {

        current += speed;

        if (current >= value) {

            current = value;

            clearInterval(timer);

        }

        element.innerHTML = current;

    }, 20);

}

// ==============================
// EMPTY STATE
// ==============================

function emptyState(text) {

    container.innerHTML = `

<div class="empty">

<i class="fas fa-folder-open"></i>

<h2>${text}</h2>

<p>

Click the Add button to create one.

</p>

</div>

`;

}


// ==============================
// MODALS
// ==============================

async function openModal() {

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("address").value = "";

    await loadBranchOptions("studentBranch", currentBranch);

    const saveBtn = document.querySelector("#modal .save");
    if (saveBtn) {
        saveBtn.innerHTML = `<i class="fas fa-save"></i> Save Student`;
        saveBtn.onclick = submitStudent;
    }

    document.querySelector("#modal .modal-header h2").textContent = "Add Student";

    studentModal.style.display = "flex";

}

function closeModal() {

    studentModal.style.display = "none";

}

function openCourseModal() {

    document.getElementById("courseName").value = "";
    document.getElementById("courseCode").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("courseDescription").value = "";

    const saveBtn = document.querySelector("#courseModal .save");
    if (saveBtn) {
        saveBtn.innerHTML = `<i class="fas fa-save"></i> Save Course`;
        saveBtn.onclick = saveCourse;
    }

    document.querySelector("#courseModal .modal-header h2").textContent = "Add Course";

    courseModal.style.display = "flex";

}

function closeCourseModal() {

    courseModal.style.display = "none";

}

async function openBranchModal() {

    document.getElementById("branchName").value = "";
    document.getElementById("branchDescription").value = "";
    document.getElementById("branchCourse").value = "";

    await loadCourseOptions("branchCourse", currentCourse);

    const saveBtn = document.querySelector("#branchModal .save");
    if (saveBtn) {
        saveBtn.innerHTML = `<i class="fas fa-save"></i> Save Branch`;
        saveBtn.onclick = saveBranch;
    }

    document.querySelector("#branchModal .modal-header h2").textContent = "Add Branch";

    branchModal.style.display = "flex";

}

function closeBranchModal() {

    branchModal.style.display = "none";

}

async function loadCourseOptions(selectId, selectedId = null) {

    const select = document.getElementById(selectId);

    if (!select) return;

    select.innerHTML = `<option value="">Select Course</option>`;

    try {

        const courses = await api("/course");

        courses.forEach(course => {

            const option = document.createElement("option");

            option.value = course._id;

            option.textContent = `${course.name} ${course.code ? `(${course.code})` : ""}`;

            select.appendChild(option);

        });

        if (selectedId) select.value = selectedId;

    }

    catch (err) {

        toast("Unable to load courses", "error");

    }

}

async function loadBranchOptions(selectId, selectedId = null) {

    const select = document.getElementById(selectId);

    if (!select) return;

    select.innerHTML = `<option value="">Select Branch</option>`;

    try {

        let url = "/branch";

        if (currentCourse) {

            url += `?courseId=${currentCourse}`;

        }

        const branches = await api(url);

        branches.forEach(branch => {

            const option = document.createElement("option");

            option.value = branch._id;

            option.textContent = branch.name;

            select.appendChild(option);

        });

        if (selectedId) select.value = selectedId;

    }

    catch (err) {

        toast("Unable to load branches", "error");

    }

}

// ESC closes everything

window.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        closeModal();

        closeCourseModal();

        closeBranchModal();

    }

});

// Click Outside

window.onclick = e => {

    if (e.target === studentModal)

        closeModal();

    if (e.target === courseModal)

        closeCourseModal();

    if (e.target === branchModal)

        closeBranchModal();

}

// ==============================
// API HELPER
// ==============================
async function api(url, method = "GET", body = null) {

    const token = localStorage.getItem("scholarsync_token");

    const options = {

        method,

        headers: {

            "Content-Type": "application/json",

            "Authorization": `Bearer ${token}`

        }

    };

    if (body) {

        options.body = JSON.stringify(body);

    }

    const response = await fetch(API + url, options);

    const data = await response.json();

    if (!response.ok) {

        throw new Error(data.message || "Request Failed");

    }

    return data.data || data;

}


// ===============================================
// DASHBOARD ENGINE
// ===============================================

// Dashboard Statistics

async function loadDashboard() {

    try {

        showLoading();

        const courseData = await api("/course");

        courses = courseData;

        animateCounter(courseCount, courses.length);
        if (courseCountSide) animateCounter(courseCountSide, courses.length);

        let totalBranches = 0;
        let totalStudents = 0;

        for (const course of courses) {

            console.log("Course Name:", course.name);
            console.log("Course ID:", course._id);

            const branchData = await api(`/branch?courseId=${course._id}`);

            console.log("Branches:", branchData);
            if (branchData.length > 0) {
                console.log("First Branch Course ID:", branchData[0].courseId);
            }

            totalBranches += branchData.length;

            for (const branch of branchData) {

                const studentData = await api(`/student?branchId=${branch._id}`);

                console.log("Students:", studentData);

                totalStudents += studentData.length;

            }

        }

        console.log("Total Branches:", totalBranches);
        console.log("Total Students:", totalStudents);

        animateCounter(branchCount, totalBranches);
        if (branchCountSide) animateCounter(branchCountSide, totalBranches);

        animateCounter(studentCount, totalStudents);
        if (studentCountSide) animateCounter(studentCountSide, totalStudents);

        // ============================
        // Recent Students
        // ============================

        const recentStudentsBody = document.getElementById("recentStudents");

        if (recentStudentsBody) {

            recentStudentsBody.innerHTML = "";

            const allStudents = [];

            for (const course of courses) {

                const branchData = await api(`/branch?courseId=${course._id}`);

                for (const branch of branchData) {

                    const studentData = await api(`/student?branchId=${branch._id}`);

                    studentData.forEach(student => {

                        allStudents.push({
                            ...student,
                            course: course.name
                        });

                    });

                }

            }

            if (allStudents.length === 0) {

                recentStudentsBody.innerHTML = `
            <tr>
                <td colspan="3">No Students Found</td>
            </tr>
        `;

            } else {

                allStudents.slice(0, 5).forEach(student => {

                    recentStudentsBody.innerHTML += `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                    <td>
                        <span class="status active">
                            Active
                        </span>
                    </td>
                </tr>
            `;

                });

            }

        }
        await loadRecentActivities();
        hideLoading();

    }

    catch (err) {

        hideLoading();

        toast("Unable to load dashboard", "error");

        console.error(err);

    }

}

async function loadRecentActivities() {

    try {

        const activities = await api("/activity");

        const activityList = document.getElementById("activityList");

        if (!activityList) return;

        activityList.innerHTML = "";

        if (activities.length === 0) {

            activityList.innerHTML = `
                <div class="activity-item">
                    <div>
                        <h4>No Activity</h4>
                        <p>No recent activity found.</p>
                    </div>
                </div>
            `;

            return;

        }

        activities.forEach(activity => {

            let color = "blue";
            let icon = "fa-circle";

            if (activity.type === "Student") {

                color = "blue";
                icon = "fa-user-plus";

            }

            else if (activity.type === "Course") {

                color = "green";
                icon = "fa-book";

            }

            else if (activity.type === "Branch") {

                color = "orange";
                icon = "fa-code-branch";

            }

            activityList.innerHTML += `

            <div class="activity-item">

                <div class="activity-icon ${color}">

                    <i class="fas ${icon}"></i>

                </div>

                <div>

                    <h4>${activity.action}</h4>

                    <p>${activity.message}</p>

                    <small>${new Date(activity.createdAt).toLocaleString()}</small>

                </div>

            </div>

            `;

        });

    }

    catch (error) {

        console.error(error);

    }

}
// ======================================
// DASHBOARD VIEW
async function showDashboard() {

    title.innerHTML = "Dashboard";

    document.getElementById("dashboardContent").style.display = "block";
    document.getElementById("analyticsContent").style.display = "none";
    document.getElementById("coursesContent").style.display = "none";
    document.getElementById("branchesContent").style.display = "none";
    document.getElementById("studentsContent").style.display = "none";

    showLoading();

    try {

        await loadDashboard();

        hideLoading();

    } catch (err) {

        hideLoading();

        toast("Unable to load dashboard", "error");

        console.error(err);

    }

}
// ===============================================
// ANALYTICS
// ===============================================

async function showAnalytics() {

    title.innerHTML = "Analytics";

    showLoading();

    try {

        const courses = await api("/course");

        let totalCourses = courses.length;

        let totalBranches = 0;

        let totalStudents = 0;

        let branchLabels = [];

        let branchCounts = [];

        for (const course of courses) {

            const branches = await api(`/branch?courseId=${course._id}`);

            totalBranches += branches.length;

            for (const branch of branches) {

                const students = await api(`/student?branchId=${branch._id}`);

                totalStudents += students.length;

                branchLabels.push(branch.name);

                branchCounts.push(students.length);

            }

        }
        const analyticsContent = document.getElementById("analyticsContent");

        document.getElementById("dashboardContent").style.display = "none";
        document.getElementById("branchesContent").style.display = "none";
        document.getElementById("coursesContent").style.display = "none";
        document.getElementById("studentsContent").style.display = "none";
        analyticsContent.style.display = "block";

        analyticsContent.innerHTML = `


        <div class="analytics-header">
            <h1>Analytics Dashboard</h1>
                <button class="btn" onclick="closeAnalytics()">
                <i class="fas fa-arrow-left"></i>
                Back
                </button>
        </div>

<div class="analytics-page">

<div class="analytics-cards">

<div class="analytics-card">

<h3>Total Students</h3>

<h1>${totalStudents}</h1>

</div>

<div class="analytics-card">

<h3>Total Courses</h3>

<h1>${totalCourses}</h1>

</div>

<div class="analytics-card">

<h3>Total Branches</h3>

<h1>${totalBranches}</h1>

</div>

<div class="analytics-card">

<h3>Active Users</h3>

<h1>${Math.floor(totalStudents * 0.85)}</h1>

</div>

</div>

<div class="chart-grid">

<div class="chart-card">

<h2>Students by Branch</h2>

<canvas id="branchChart"></canvas>

</div>

<div class="chart-card">

<h2>Overall Distribution</h2>

<canvas id="pieChart"></canvas>

</div>

<div class="chart-card full">

<h2>Monthly Growth</h2>

<canvas id="growthChart"></canvas>

</div>
</div>

<div class="analytics-bottom">

    <div class="activity-card">

        <h2>
            <i class="fas fa-clock"></i>
            Recent Activity
        </h2>

        <div class="activity">

            <div>
                <span class="dot green"></span>
                Student Added
                <small>2 min ago</small>
            </div>

            <div>
                <span class="dot blue"></span>
                Course Updated
                <small>10 min ago</small>
            </div>

            <div>
                <span class="dot orange"></span>
                Branch Created
                <small>25 min ago</small>
            </div>

            <div>
                <span class="dot red"></span>
                Profile Updated
                <small>1 hour ago</small>
            </div>

        </div>

    </div>

    <div class="progress-card">

        <h2>System Progress</h2>

        <div class="progress-item">
            <p>Admissions</p>
            <div class="progress">
                <div style="width:82%"></div>
            </div>
        </div>

        <div class="progress-item">
            <p>Courses</p>
            <div class="progress">
                <div style="width:68%"></div>
            </div>
        </div>

        <div class="progress-item">
            <p>Branches</p>
            <div class="progress">
                <div style="width:95%"></div>
            </div>
        </div>

        <div class="progress-item">
            <p>Students</p>
            <div class="progress">
                <div style="width:90%"></div>
            </div>
        </div>

    </div>

</div>

<div class="analytics-buttons">

    <button
        class="btn"
        onclick="exportAnalyticsPDF()">

        <i class="fas fa-file-pdf"></i>

        Export PDF

    </button>

    <button
        class="btn secondary"
        onclick="exportAnalyticsExcel()">

        <i class="fas fa-file-excel"></i>

        Export Excel

    </button>

</div>

</div>

`;

        hideLoading();
        analyticsData = {

            totalStudents,

            totalCourses,

            totalBranches,

            activeUsers: Math.floor(totalStudents * 0.85),

            branchLabels,

            branchCounts

        };
        createCharts(
            branchLabels,
            branchCounts,
            totalStudents,
            totalCourses,
            totalBranches
        );

    } catch (err) {

        hideLoading();

        toast("Unable to load analytics", "error");

        console.error(err);

    }

}

//==============================================
// CHARTS
//==============================================

function createCharts(branchLabels, branchCounts, totalStudents, totalCourses, totalBranches) {

    new Chart(document.getElementById("branchChart"), {

        type: "bar",

        data: {

            labels: branchLabels,

            datasets: [{

                label: "Students",

                data: branchCounts,

                borderRadius: 10,

                backgroundColor: [
                    "#5B5FEF",
                    "#7C4DFF",
                    "#3B82F6",
                    "#22C55E",
                    "#F59E0B",
                    "#EF4444",
                    "#06B6D4"
                ]

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: false

                }

            }

        }

    });

    new Chart(document.getElementById("pieChart"), {

        type: "doughnut",

        data: {

            labels: ["Students", "Courses", "Branches"],

            datasets: [{

                data: [

                    totalStudents,

                    totalCourses,

                    totalBranches

                ],

                backgroundColor: [

                    "#5B5FEF",

                    "#22C55E",

                    "#F59E0B"

                ]

            }]

        },

        options: {

            responsive: true

        }

    });

    new Chart(document.getElementById("growthChart"), {

        type: "line",

        data: {

            labels: [

                "Jan",

                "Feb",

                "Mar",

                "Apr",

                "May",

                "Jun",

                "Jul"

            ],

            datasets: [{

                label: "Admissions",

                data: [

                    15,

                    30,

                    45,

                    65,

                    80,

                    95,

                    110

                ],

                fill: true,

                tension: .4,

                backgroundColor: "rgba(91,95,239,.15)",

                borderColor: "#5B5FEF"

            }]

        },

        options: {

            responsive: true

        }

    });

}
// ===============================================
// LOAD COURSES
// ===============================================

async function showCourses() {

    title.innerHTML = "Courses";

    currentPage = "courses";

    searchInput.value = "";

    showLoading();

    try {

        courses = await api("/course");

        document.getElementById("dashboardContent").style.display = "none";
        document.getElementById("analyticsContent").style.display = "none";
        document.getElementById("branchesContent").style.display = "none";
        document.getElementById("studentsContent").style.display = "none";

        const coursesContent = document.getElementById("coursesContent");

        coursesContent.style.display = "block";

        renderCoursesOverlay(courses);




        hideLoading();

    }

    catch (err) {

        hideLoading();

        toast("Failed to load courses", "error");

    }

}
// ===============================================
// REFRESH
// ===============================================

async function refreshDashboard() {

    await loadDashboard();

    await showCourses();

}

// ===============================================
// NAVIGATION
// ===============================================

function navigate(page) {

    historyStack.push(page);

}

// ===============================================
// GO BACK
// ===============================================

function goBack() {

    if (historyStack.length === 0) {

        showCourses();

        return;

    }

    const previous = historyStack.pop();

    previous();

}

// ===============================================
// PAGE INIT
// ===============================================

window.addEventListener("DOMContentLoaded", async () => {

    document.getElementById("analyticsContent").style.display = "none";
    document.getElementById("dashboardContent").style.display = "block";

    showLoading();

    await loadDashboard();

    await loadCourseOptions("branchCourse");

    await loadBranchOptions("studentBranch");

    hideLoading();

});

// ===============================================
// SIDEBAR ACTIVE
// ===============================================

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(i => i.classList.remove("active"));

        item.classList.add("active");

    });

});
// ===============================================
// COURSE CRUD
// ===============================================

// Open Course Modal
function addCourse() {

    document.getElementById("courseName").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("courseDescription").value = "";

    openCourseModal();

}

// Save Course
async function saveCourse() {

    const name = document.getElementById("courseName").value.trim();
    let code = document.getElementById("courseCode").value.trim();
    const duration = document.getElementById("duration").value.trim();
    const description = document.getElementById("courseDescription").value.trim();

    if (!name || !duration) {

        toast("Course name and duration are required", "warning");

        return;

    }

    if (!code) {
        code = name
            .split(" ")
            .map(word => word[0] || "")
            .join("")
            .toUpperCase()
            .substring(0, 6);
    }

    try {

        showLoading();

        await api("/course", "POST", {

            name,
            code,
            duration,
            description

        });

        hideLoading();

        toast("Course Added Successfully", "success");

        closeCourseModal();

        await loadDashboard();

        await showCourses();

    }

    catch (err) {

        hideLoading();

        toast(err.message || "Unable to add course", "error");

        console.error(err);

    }

}

// ===============================================
// DELETE COURSE
// ===============================================

async function deleteCourse(id) {

    if (!confirm("Delete this course?"))

        return;

    try {

        showLoading();

        await api(`/course/${id}`, "DELETE");

        hideLoading();

        toast("Course Deleted", "success");

        await loadDashboard();

        await showCourses();

    }

    catch (err) {

        hideLoading();

        toast("Delete Failed", "error");

    }

}

// ===============================================
// EDIT COURSE
// ===============================================

async function editCourse(id) {

    const course = courses.find(c => c._id === id);

    if (!course) return;

    document.getElementById("courseName").value =
        course.name;

    document.getElementById("duration").value =
        course.duration || "";

    document.getElementById("courseDescription").value =
        course.description || "";

    openCourseModal();

    const saveButton =
        document.querySelector("#courseModal .save");

    saveButton.innerHTML =
        `<i class="fas fa-save"></i> Update Course`;

    saveButton.onclick = async () => {

        try {

            showLoading();

            await api(`/course/${id}`, "PUT", {

                name:
                    document.getElementById("courseName").value,

                duration:
                    document.getElementById("duration").value,

                description:
                    document.getElementById("courseDescription").value

            });

            hideLoading();

            toast("Course Updated", "success");

            closeCourseModal();

            saveButton.innerHTML =
                `<i class="fas fa-save"></i> Save Course`;

            saveButton.onclick = saveCourse;

            await loadDashboard();

            await showCourses();

        }

        catch (err) {

            hideLoading();

            toast("Update Failed", "error");

        }

    };

}

// ===============================================
// RENDER COURSES
// (Replace the old renderCourses function)
// ===============================================

function renderCourses(data) {

    if (data.length === 0) {

        emptyState("No Courses Available");

        return;

    }

    container.innerHTML = "";

    data.forEach(course => {

        container.innerHTML += `

<div class="card">

<button
class="delete-btn"
onclick="deleteCourse('${course._id}')">

<i class="fas fa-trash"></i>

</button>

<span>

📚 ${course.name}

</span>

<p>

Duration:
<strong>

${course.duration || "N/A"}

</strong>

</p>

<p>

${course.description || "No description available"}

</p>

<br>

<div
style="display:flex;gap:10px;">

<button
class="btn"

onclick="showBranches('${course._id}')">

Open

</button>

<button
class="btn secondary"

onclick="editCourse('${course._id}')">

Edit

</button>

</div>

</div>

`;

    });

}

function renderCoursesOverlay(data) {

    const coursesContent = document.getElementById("coursesContent");

    coursesContent.innerHTML = `

    <div class="analytics-header">

        <h1>Course Management</h1>


        <button class="btn" onclick="closeCourses()">

            <i class="fas fa-arrow-left"></i>

            Back

        </button>

    </div>

    <div class="analytics-page">

        <div class="analytics-cards">

            <div class="analytics-card">

                <h3>Total Courses</h3>

                <h1>${data.length}</h1>

            </div>

        </div>

        <div class="course-grid">

        </div>

    </div>

    `;

    const grid = coursesContent.querySelector(".course-grid");

    data.forEach(course => {

        grid.innerHTML += `

        <div class="card">

            <button
                class="delete-btn"
                onclick="deleteCourse('${course._id}')">

                <i class="fas fa-trash"></i>

            </button>

            <span>📚 ${course.name}</span>

            <p>

                Duration:
                <strong>${course.duration || "N/A"}</strong>

            </p>

            <p>

                ${course.description || "No description"}

            </p>

            <br>

            <div style="display:flex;gap:10px;">

                <button
                    class="btn"
                    onclick="showBranches('${course._id}')">

                    Open

                </button>

                <button
                    class="btn secondary"
                    onclick="editCourse('${course._id}')">

                    Edit

                </button>

            </div>

        </div>

        `;

    });

}

function renderBranchesOverlay(data) {

    const branchesContent =
        document.getElementById("branchesContent");

    branchesContent.innerHTML = `

<div class="analytics-header">

<h1>Branch Management</h1>

<button class="btn"
onclick="closeBranches()">

<i class="fas fa-arrow-left"></i>

Back

</button>

</div>

<div class="analytics-page">

<div class="analytics-cards">

<div class="analytics-card">

<h3>Total Branches</h3>

<h1>${data.length}</h1>

</div>

</div>

<div class="course-grid">

</div>

</div>

`;

    const grid =
        branchesContent.querySelector(".course-grid");

    data.forEach(branch => {

        grid.innerHTML += `

<div class="card">

<button

class="delete-btn"

onclick="deleteBranch('${branch._id}')">

<i class="fas fa-trash"></i>

</button>

<span>

🌿 ${branch.name}

</span>

<p>

Students Management

</p>

<br>

<div style="display:flex;gap:10px;">

<button

class="btn"

onclick="showStudents('${branch._id}')">

Open

</button>

<button

class="btn secondary"

onclick="editBranch('${branch._id}')">

Edit

</button>

</div>

</div>

`;

    });

}

function renderStudentsOverlay(data) {

    const studentsContent =
        document.getElementById("studentsContent");

    studentsContent.innerHTML = `

<div class="analytics-header">

    <h1>Student Management</h1>

    <button class="btn" onclick="closeStudents()">
        <i class="fas fa-arrow-left"></i>
        Back
    </button>

</div>

<div class="analytics-page">

    <div class="analytics-cards">

        <div class="analytics-card">
            <h3>Total Students</h3>
            <h1>${data.length}</h1>
        </div>

    </div>

    <div class="student-table-wrapper">

        <table class="student-overlay-table">

            <thead>

                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Action</th>
                </tr>

            </thead>

            <tbody id="studentTableBody">

            </tbody>

        </table>

    </div>

</div>

`;

    const table =
        studentsContent.querySelector(".student-overlay-table tbody");

    data.forEach(student => {

        const tbody = document.getElementById("studentTableBody");

        tbody.innerHTML += `

    <tr>

        <td>${student.name}</td>

        <td>${student.email}</td>

        <td>${student.phone}</td>

        <td>

            <button
                class="btn secondary"
                onclick="editStudent('${student._id}')">

                Edit

            </button>

            <button
                class="delete-btn"
                style="position:relative;top:0;right:0;margin-left:10px;"
                onclick="deleteStudent('${student._id}')">

                <i class="fas fa-trash"></i>

            </button>

        </td>

    </tr>

    `;

    });
}
// ===============================================
// BRANCH CRUD
// ===============================================

// Show Branches
async function showBranches(courseId = null) {

    title.innerHTML = "Branches";

    currentPage = "branches";

    searchInput.value = "";

    showLoading();

    try {

        let url = "/branch";

        if (courseId) {
            currentCourse = courseId;
            url = `/branch?courseId=${courseId}`;
        }

        branches = await api(url);

        // Hide all other sections
        document.getElementById("dashboardContent").style.display = "none";
        document.getElementById("analyticsContent").style.display = "none";
        document.getElementById("coursesContent").style.display = "none";
        document.getElementById("studentsContent").style.display = "none";

        // Show Branches
        const branchesContent = document.getElementById("branchesContent");
        branchesContent.style.display = "block";

        // Render Branches
        renderBranchesOverlay(branches);

        hideLoading();

    } catch (err) {

        hideLoading();
        toast("Unable to load branches", "error");
        console.error(err);

    }
}
// ===============================================
// RENDER BRANCHES
// ===============================================

function renderBranches(data) {

    if (data.length === 0) {

        container.innerHTML = `

        <div class="empty">

            <i class="fas fa-code-branch"></i>

            <h2>No Branch Found</h2>

            <br>

            <button
            class="btn"
            onclick="addBranch()">

            Add First Branch

            </button>

        </div>

        `;

        return;

    }

    container.innerHTML = "";

    data.forEach(branch => {

        container.innerHTML += `

        <div class="card">

            <button

            class="delete-btn"

            onclick="deleteBranch('${branch._id}')">

                <i class="fas fa-trash"></i>

            </button>

            <span>

                🌿 ${branch.name}

            </span>

            <p>

                Students Management

            </p>

            <br>

            <div style="display:flex;gap:10px;">

                <button

                class="btn"

                onclick="showStudents('${branch._id}')">

                Open

                </button>

                <button

                class="btn secondary"

                onclick="editBranch('${branch._id}')">

                Edit

                </button>

            </div>

        </div>

        `;

    });

}

// ===============================================
// ADD BRANCH
// ===============================================

function addBranch() {

    document.getElementById("branchName").value = "";

    openBranchModal();

}

// ===============================================
// SAVE BRANCH
// ===============================================

async function saveBranch() {

    const name = document.getElementById("branchName").value.trim();
    const courseId = currentCourse || document.getElementById("branchCourse").value;

    if (name === "" || !courseId) {

        toast("Enter Branch Name and select a Course", "warning");

        return;

    }

    try {

        showLoading();

        await api("/branch", "POST", {

            name,
            courseId

        });

        hideLoading();

        closeBranchModal();

        toast("Branch Added", "success");

        await showBranches(courseId);

        await loadDashboard();

    }

    catch (err) {

        hideLoading();

        toast(err.message || "Unable to Save", "error");

    }

}

// ===============================================
// DELETE BRANCH
// ===============================================

async function deleteBranch(id) {

    if (!confirm("Delete this branch?"))

        return;

    try {

        showLoading();

        await api(`/branch/${id}`, "DELETE");

        hideLoading();

        toast("Branch Deleted", "success");

        if (currentCourse) {
            await showBranches(currentCourse);
        } else {
            await showCourses();
        }

        await loadDashboard();

    }

    catch (err) {

        hideLoading();

        toast("Delete Failed", "error");

    }

}

// ===============================================
// EDIT BRANCH
// ===============================================

function editBranch(id) {

    const branch =

        branches.find(b => b._id === id);

    if (!branch)

        return;

    document.getElementById("branchName").value =

        branch.name;

    openBranchModal();

    const saveBtn =

        document.querySelector("#branchModal .save");

    saveBtn.innerHTML =

        `<i class="fas fa-save"></i> Update Branch`;

    saveBtn.onclick = async () => {

        try {

            showLoading();

            await api(`/branch/${id}`, "PUT", {

                name:

                    document.getElementById("branchName").value

            });

            hideLoading();

            closeBranchModal();

            toast("Branch Updated", "success");

            saveBtn.innerHTML =

                `<i class="fas fa-save"></i> Save Branch`;

            saveBtn.onclick = saveBranch;

            showBranches(currentCourse);

            loadDashboard();

        }

        catch (err) {

            hideLoading();

            toast("Update Failed", "error");

        }

    };

}
// ===============================================
// STUDENT CRUD
// ===============================================

// -----------------------------
// Show Students
// -----------------------------
async function showStudents(branchId = null) {

    title.innerHTML = "Students";

    currentPage = "students";

    searchInput.value = "";

    showLoading();

    try {

        let url = "/student";

        if (branchId) {
            currentBranch = branchId;
            url = `/student?branchId=${branchId}`;
        }

        students = await api(url);

        document.getElementById("dashboardContent").style.display = "none";
        document.getElementById("analyticsContent").style.display = "none";
        document.getElementById("coursesContent").style.display = "none";
        document.getElementById("branchesContent").style.display = "none";

        const studentsContent =
            document.getElementById("studentsContent");

        studentsContent.style.display = "block";

        renderStudentsOverlay(students);

        hideLoading();

    }

    catch (err) {

        hideLoading();

        toast("Unable to load students", "error");

        console.error(err);

    }

}

// -----------------------------
// Render Students
// -----------------------------
function renderStudents(data) {

    if (data.length === 0) {

        container.innerHTML = `

        <div class="empty">

            <i class="fas fa-user-graduate"></i>

            <h2>No Students Found</h2>

            <p>Add your first student.</p>

            <br>

            <button class="btn" onclick="openModal()">

                Add Student

            </button>

        </div>

        `;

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

    const table = document.querySelector(".table");

    data.forEach(student => {

        table.innerHTML += `

<div class="row">

<div>${student.name}</div>

<div>${student.email}</div>

<div>${student.phone}</div>

<div style="display:flex;gap:8px;justify-content:center;">

<button
onclick="editStudent('${student._id}')">

Edit

</button>

<button
class="delete-btn"
style="position:relative;top:0;right:0;"
onclick="deleteStudent('${student._id}')">

<i class="fas fa-trash"></i>

</button>

</div>

</div>

`;

    });

}

// -----------------------------
// Save Student
// -----------------------------
async function submitStudent() {

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();

    const branchId = currentBranch || document.getElementById("studentBranch").value;

    if (!name || !email || !phone || !branchId) {

        toast("Fill all required fields and select a branch", "warning");

        return;

    }

    try {

        showLoading();

        await api("/student", "POST", {

            name,

            email,

            phone,

            address,

            branchId

        });

        hideLoading();

        closeModal();

        toast("Student Added", "success");

        await loadDashboard();

        await showStudents(branchId);

    }

    catch (err) {

        hideLoading();

        toast(err.message || "Unable to save student", "error");

    }

}

// -----------------------------
// Delete Student
// -----------------------------
async function deleteStudent(id) {

    if (!confirm("Delete this student?"))

        return;

    try {

        showLoading();

        await api(`/student/${id}`, "DELETE");

        hideLoading();

        toast("Student Deleted", "success");

        await loadDashboard();

        await showStudents(currentBranch);

    }

    catch (err) {

        hideLoading();

        toast("Delete Failed", "error");

    }

}

// -----------------------------
// Edit Student
// -----------------------------
async function editStudent(id) {

    const student = students.find(s => s._id === id);

    if (!student) return;

    document.getElementById("name").value = student.name;

    document.getElementById("email").value = student.email;

    document.getElementById("phone").value = student.phone;

    document.getElementById("address").value = student.address || "";

    const branchId = student.branchId?._id || currentBranch;

    await loadBranchOptions("studentBranch", branchId);

    openModal();

    const saveBtn = document.querySelector("#modal .save");

    if (saveBtn) {
        saveBtn.innerHTML = `<i class="fas fa-save"></i> Update Student`;
        saveBtn.onclick = async () => {
            try {
                showLoading();
                await api(`/student/${id}`, "PUT", {
                    name: document.getElementById("name").value,
                    email: document.getElementById("email").value,
                    phone: document.getElementById("phone").value,
                    address: document.getElementById("address").value
                });
                hideLoading();
                closeModal();
                toast("Student Updated", "success");
                saveBtn.innerHTML = `<i class="fas fa-save"></i> Save Student`;
                saveBtn.onclick = submitStudent;
                await loadDashboard();

                await showStudents(currentBranch);
            }
            catch (err) {
                hideLoading();
                toast("Update Failed", "error");
            }
        };
    }

}


// ==============================
// DARK MODE
// ==============================

const body = document.body;

function toggleDarkMode() {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        toast("Dark Mode Enabled");

    } else {

        localStorage.setItem("theme", "light");

        toast("Light Mode Enabled");

    }

    updateThemeIcon();

}

(function loadTheme() {

    const theme = localStorage.getItem("theme");

    if (theme === "dark") {

        body.classList.add("dark");

    }

})();

const themeToggle = document.getElementById("themeToggle");
const themeToggleIcon = themeToggle?.querySelector("i");

function updateThemeIcon() {
    if (!themeToggleIcon) return;
    if (body.classList.contains("dark")) {
        themeToggleIcon.className = "fas fa-sun";
    } else {
        themeToggleIcon.className = "fas fa-moon";
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", toggleDarkMode);
}

updateThemeIcon();

// ==============================
// LOGOUT
// ==============================

function logout() {

    const ok = confirm("Are you sure you want to logout?");

    if (!ok) return;

    showLoading();

    setTimeout(() => {

        localStorage.removeItem("scholarsync_token");
        localStorage.removeItem("scholarsync_user");

        window.location.href = "login.html";

    }, 700);

}

// ==============================
// KEYBOARD SHORTCUTS
// ==============================

window.addEventListener("keydown", e => {

    // Ctrl + K
    if (e.ctrlKey && e.key.toLowerCase() === "k") {

        e.preventDefault();

        searchInput.focus();

    }

    // Ctrl + N
    if (e.ctrlKey && e.key.toLowerCase() === "n") {

        e.preventDefault();

        openModal();

    }

    // Ctrl + Shift + C
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "c") {

        e.preventDefault();

        openCourseModal();

    }

});

// ==============================
// AUTO REFRESH
// ==============================

// Refresh dashboard every 5 minutes
setInterval(() => {

    loadDashboard();

}, 300000);

// ==============================
// GREETING
// ==============================

(function greeting() {

    const hour = new Date().getHours();

    let message = "Welcome";

    if (hour < 12) {

        message = "Good Morning ☀️";

    }

    else if (hour < 17) {

        message = "Good Afternoon 🌤";

    }

    else {

        message = "Good Evening 🌙";

    }

    console.log(message);

})();

// ==============================
// SMOOTH SCROLL
// ==============================

function scrollTopPage() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

// ==============================
// NETWORK STATUS
// ==============================

window.addEventListener("offline", () => {

    toast("Internet Connection Lost", "warning");

});

window.addEventListener("online", () => {

    toast("Back Online", "success");

});

// ==============================
// BUTTON LOADING
// ==============================

function loadingButton(button, text) {

    button.disabled = true;

    button.dataset.original = button.innerHTML;

    button.innerHTML =

        `<i class="fas fa-spinner fa-spin"></i> ${text}`;

}

function resetButton(button) {

    button.disabled = false;

    button.innerHTML = button.dataset.original;

}

// ==============================
// TOOLTIPS
// ==============================

document.querySelectorAll("[title]").forEach(item => {

    item.style.cursor = "pointer";

});

// ==============================
// PAGE VISIBILITY
// ==============================

document.addEventListener("visibilitychange", () => {

    if (!document.hidden) {

        loadDashboard();

    }

});

/*=========================
Hamburger Menu
=========================*/
const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");

hamburger.addEventListener("click", () => {

    if (window.innerWidth <= 768) {

        sidebar.classList.toggle("active");

    } else {

        sidebar.classList.toggle("collapsed");

    }

});
const settingsPopup = document.getElementById("settingsPopup");

function toggleSettingsPopup() {

    settingsPopup.classList.toggle("show");

}

document.addEventListener("click", function (e) {

    const settingsButton = e.target.closest('[onclick="toggleSettingsPopup()"]');

    if (
        !settingsPopup.contains(e.target) &&
        !settingsButton
    ) {

        settingsPopup.classList.remove("show");

    }

});
document.querySelector(".notification")?.addEventListener("click", () => {
    window.location.href = "notification.html";
});

function closeAnalytics() {

    document.getElementById("analyticsContent").style.display = "none";

    document.getElementById("dashboardContent").style.display = "block";

}
function closeCourses() {

    document.getElementById("coursesContent").style.display = "none";

    showDashboard();

}
function closeBranches() {

    document.getElementById("branchesContent").style.display = "none";

    showDashboard();

}
function closeStudents() {

    document.getElementById("studentsContent").style.display = "none";

    showDashboard();

}
document.addEventListener("click", function (e) {

    if (
        window.innerWidth <= 768 &&
        !sidebar.contains(e.target) &&
        !hamburger.contains(e.target)
    ) {

        sidebar.classList.remove("active");

    }

});
// ===============================================
// REPORTS
// ===============================================

function showReports() {

    title.innerHTML = "Reports";

    document.getElementById("dashboardContent").style.display = "none";
    document.getElementById("analyticsContent").style.display = "none";
    document.getElementById("coursesContent").style.display = "none";
    document.getElementById("branchesContent").style.display = "none";
    document.getElementById("studentsContent").style.display = "none";

    const reportContent = document.getElementById("reportContent");

    reportContent.style.display = "block";

    reportContent.innerHTML = `

<div class="analytics-header">

    <h1>Report Generator</h1>

    <button class="btn" onclick="closeReports()">

        <i class="fas fa-arrow-left"></i>

        Back

    </button>

</div>

<div class="analytics-page">

    <div class="chart-card">

        <h2>Create Report</h2>

        <br>

        <label>Report Type</label>

        <select id="reportType">

            <option value="dashboard">Dashboard Summary</option>

            <option value="students">Students Report</option>

            <option value="courses">Courses Report</option>

            <option value="branches">Branches Report</option>

            <option value="complete">Complete System Report</option>

        </select>

        <br><br>

        <label>From Date</label>

        <input type="date" id="fromDate">

        <br><br>

        <label>To Date</label>

        <input type="date" id="toDate">

        <br><br>

        <button class="btn" onclick="previewReport()">

            Preview

        </button>

        <button class="btn secondary" onclick="generatePDF()">

            Export PDF

        </button>

    </div>

    <div class="chart-card" id="reportPreview">

        <h2>Preview</h2>

        <p>Select report type and click Preview.</p>

    </div>

</div>

`;

}

function closeReports() {

    document.getElementById("reportContent").style.display = "none";

    showDashboard();

}



async function previewReport() {

    try {

        const reportType =
            document.getElementById("reportType").value;

        const preview =
            document.getElementById("reportPreview");

        preview.innerHTML = `
        <h2>Loading Report...</h2>
        `;

        const courses = await api("/course");

        let totalCourses = courses.length;

        let totalBranches = 0;

        let totalStudents = 0;

        let recentStudents = [];

        for (const course of courses) {

            const branches =
                await api(`/branch?courseId=${course._id}`);

            totalBranches += branches.length;

            for (const branch of branches) {

                const students =
                    await api(`/student?branchId=${branch._id}`);

                totalStudents += students.length;

                recentStudents.push(...students);

            }

        }

        preview.innerHTML = `

<div class="report-preview">

<h1>ScholarSync Report</h1>

<hr>

<p>

<b>Report Type:</b>

${reportType}

</p>

<p>

<b>Generated:</b>

${new Date().toLocaleString()}

</p>

<br>

<h2>Summary</h2>

<table class="report-table">

<tr>

<td>Total Courses</td>

<td>${totalCourses}</td>

</tr>

<tr>

<td>Total Branches</td>

<td>${totalBranches}</td>

</tr>

<tr>

<td>Total Students</td>

<td>${totalStudents}</td>

</tr>

</table>

<br>

<h2>Recent Students</h2>

<table class="report-table">

<tr>

<th>Name</th>

<th>Email</th>

<th>Phone</th>

</tr>

${recentStudents.slice(0, 10).map(student => `

<tr>

<td>${student.name}</td>

<td>${student.email}</td>

<td>${student.phone}</td>

</tr>

`).join("")}

</table>

</div>

`;

    }

    catch (err) {

        console.error(err);

        toast("Unable to generate report", "error");

    }

}
async function generatePDF() {

    try {

        const { jsPDF } = window.jspdf;

        const doc = new jsPDF();

        const courses = await api("/course");

        let totalCourses = courses.length;
        let totalBranches = 0;
        let totalStudents = 0;

        let recentStudents = [];

        for (const course of courses) {

            const branches =
                await api(`/branch?courseId=${course._id}`);

            totalBranches += branches.length;

            for (const branch of branches) {

                const students =
                    await api(`/student?branchId=${branch._id}`);

                totalStudents += students.length;

                recentStudents.push(...students);

            }

        }

        let y = 20;

        doc.setFontSize(22);
        doc.text("ScholarSync Report", 20, y);

        y += 12;

        doc.setFontSize(11);
        doc.text(
            "Generated: " + new Date().toLocaleString(),
            20,
            y
        );

        y += 15;

        doc.setFontSize(16);
        doc.text("Summary", 20, y);

        y += 10;

        doc.setFontSize(12);

        doc.text(
            `Total Courses : ${totalCourses}`,
            20,
            y
        );

        y += 8;

        doc.text(
            `Total Branches : ${totalBranches}`,
            20,
            y
        );

        y += 8;

        doc.text(
            `Total Students : ${totalStudents}`,
            20,
            y
        );

        y += 20;

        doc.setFontSize(16);
        doc.text("Recent Students", 20, y);

        y += 10;

        doc.setFontSize(11);

        recentStudents.slice(0, 20).forEach(student => {

            doc.text(

                `${student.name} | ${student.email} | ${student.phone}`,

                20,

                y

            );

            y += 8;

            if (y > 270) {

                doc.addPage();

                y = 20;

            }

        });

        doc.save("ScholarSync_Report.pdf");

    }

    catch (err) {

        console.error(err);

        toast("Unable to export PDF", "error");

    }

}
async function exportAnalyticsPDF() {

    try {

        const { jsPDF } = window.jspdf;

        const doc = new jsPDF();

        let y = 20;

        // Title
        doc.setFontSize(22);
        doc.text("ScholarSync Analytics Report", 20, y);

        y += 12;

        // Date
        doc.setFontSize(11);
        doc.text(
            "Generated: " + new Date().toLocaleString(),
            20,
            y
        );

        y += 18;

        // Summary
        doc.setFontSize(16);
        doc.text("Dashboard Summary", 20, y);

        y += 10;

        doc.setFontSize(12);

        doc.text(`Total Students : ${analyticsData.totalStudents}`, 20, y);
        y += 8;

        doc.text(`Total Courses : ${analyticsData.totalCourses}`, 20, y);
        y += 8;

        doc.text(`Total Branches : ${analyticsData.totalBranches}`, 20, y);
        y += 8;

        doc.text(`Active Users : ${analyticsData.activeUsers}`, 20, y);

        y += 18;

        // Branch Table
        doc.setFontSize(16);
        doc.text("Students by Branch", 20, y);

        y += 10;

        doc.setFontSize(12);

        analyticsData.branchLabels.forEach((branch, index) => {

            doc.text(
                `${branch} : ${analyticsData.branchCounts[index]} Students`,
                20,
                y
            );

            y += 8;

            // New page if needed
            if (y > 270) {

                doc.addPage();
                y = 20;

            }

        });

        doc.save("ScholarSync_Analytics_Report.pdf");

    }

    catch (err) {

        console.error(err);

        toast("Unable to export PDF", "error");

    }

}
function exportAnalyticsExcel() {

    try {

        const data = [];

        // Summary Section
        data.push({
            "ScholarSync Analytics Report": ""
        });

        data.push({
            "Generated On": new Date().toLocaleString()
        });

        data.push({});

        data.push({
            Metric: "Total Students",
            Value: analyticsData.totalStudents
        });

        data.push({
            Metric: "Total Courses",
            Value: analyticsData.totalCourses
        });

        data.push({
            Metric: "Total Branches",
            Value: analyticsData.totalBranches
        });

        data.push({
            Metric: "Active Users",
            Value: analyticsData.activeUsers
        });

        data.push({});
        data.push({});

        // Branch-wise Data
        data.push({
            Branch: "Branch Name",
            Students: "Student Count"
        });

        analyticsData.branchLabels.forEach((branch, index) => {

            data.push({

                Branch: branch,

                Students: analyticsData.branchCounts[index]

            });

        });

        const worksheet = XLSX.utils.json_to_sheet(data);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Analytics"
        );

        XLSX.writeFile(
            workbook,
            "ScholarSync_Analytics_Report.xlsx"
        );

    }

    catch (err) {

        console.error(err);

        toast("Unable to export Excel", "error");

    }

}


const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", performSearch);

searchInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        performSearch();

    }

});
async function performSearch() {

    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword === "") {

        toast("Please enter something to search", "warning");

        return;

    }

    showLoading();

    try {

        const courses = await api(`/course?search=${keyword}`);
        const branches = await api(`/branch?search=${keyword}`);
        const students = await api(`/student?search=${keyword}`);

        hideLoading();

        displaySearchResults(courses, branches, students);

    }

    catch (err) {

        hideLoading();

        console.error(err);

        toast("Search failed", "error");

    }

}
function displaySearchResults(courses, branches, students) {

    const overlay = document.getElementById("searchOverlay");
    const results = document.getElementById("searchResults");

    overlay.style.display = "flex";

    let html = "";

    if (
        courses.length === 0 &&
        branches.length === 0 &&
        students.length === 0
    ) {

        html = `
            <div style="text-align:center;padding:50px;">
                <h2>No Results Found</h2>
            </div>
        `;

        results.innerHTML = html;

        return;

    }

    if (courses.length) {

        html += `<h3>📚 Courses</h3>`;

        courses.forEach(course => {

            html += `
                <div class="search-item"
                    onclick="showCourses();closeSearchOverlay();">

                    <strong>${course.name}</strong>

                    <br>

                    ${course.code}

                </div>
            `;

        });

    }

    if (branches.length) {

        html += `<h3>🌿 Branches</h3>`;

        branches.forEach(branch => {

            html += `
                <div class="search-item"
                    onclick="showBranches('${branch.courseId}');closeSearchOverlay();">

                    <strong>${branch.name}</strong>

                </div>
            `;

        });

    }

    if (students.length) {

        html += `<h3>👨‍🎓 Students</h3>`;

        students.forEach(student => {

            html += `
                <div class="search-item"
                    onclick="showStudents('${student.branchId}');closeSearchOverlay();">

                    <strong>${student.name}</strong>

                    <br>

                    ${student.email}

                </div>
            `;

        });

    }

    results.innerHTML = html;

}
function closeSearchOverlay() {

    document.getElementById("searchOverlay").style.display = "none";

    document.getElementById("searchInput").value = "";

}
function openCourseFromSearch(id) {

    closeSearchOverlay();

    showCourses();

}
function openBranchFromSearch(id) {

    closeSearchOverlay();

    showBranches();

}
function openStudentFromSearch(id) {

    closeSearchOverlay();

    showStudents();

}
searchBtn.addEventListener("click", performSearch);

searchInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        performSearch();

    }

});