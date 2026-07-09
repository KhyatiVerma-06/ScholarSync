// ==========================================
// ScholarSync Login System
// ==========================================

// Demo credentials
// Later we'll replace this with backend API

const ADMIN_EMAIL = "admin@scholarsync.com";
const ADMIN_PASSWORD = "admin123";

// ==============================
// Elements
// ==============================

const form = document.getElementById("loginForm");

const email = document.getElementById("email");

const password = document.getElementById("password");

const togglePassword =
    document.querySelector(".togglePassword");

// ==============================
// Show / Hide Password
// ==============================

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});

// ==============================
// Toast Notification
// ==============================

function toast(message, color = "#4F46E5") {

    const toast = document.createElement("div");

    toast.innerHTML = message;

    toast.style.cssText = `

position:fixed;

top:30px;

right:30px;

background:${color};

color:white;

padding:15px 25px;

border-radius:12px;

font-size:15px;

font-weight:500;

box-shadow:0 15px 30px rgba(0,0,0,.15);

z-index:9999;

animation:slide .4s;

`;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    }, 3000);

}

// ==============================
// Login
// ==============================

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const userEmail = email.value.trim();

    const userPassword = password.value.trim();

    if (userEmail === "" || userPassword === "") {

        toast("Please fill all fields", "#EF4444");

        return;

    }

    // Demo Login

    if (

        userEmail === ADMIN_EMAIL &&

        userPassword === ADMIN_PASSWORD

    ) {

        toast("Login Successful", "#22C55E");

        // Save Login

        localStorage.setItem("loggedIn", "true");

        localStorage.setItem("username", "Administrator");

        // Loading

        document.querySelector("button").innerHTML =

            '<i class="fas fa-spinner fa-spin"></i> Logging in...';

        setTimeout(() => {

            window.location.href = "../dashboard.html";

        }, 1500);

    } else {

        toast("Invalid Email or Password", "#EF4444");

    }

});

// ==============================
// Already Logged In
// ==============================

if (localStorage.getItem("loggedIn")) {

    window.location.href = "../dashboard.html";

}