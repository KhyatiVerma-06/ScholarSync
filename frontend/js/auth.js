/**
 * ==========================================
 * ScholarSync Authentication
 * frontend/js/auth.js
 * ==========================================
 */

import { CONFIG } from "./config.js";
import api from "./api.js";
import UI from "./ui.js";
import Utils from "./utils.js";

/* ==========================================
   DOM
========================================== */

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const rememberCheckbox = document.getElementById("remember");

const togglePassword = document.getElementById("togglePassword");

const googleLogin = document.getElementById("googleLogin");
const githubLogin = document.getElementById("githubLogin");
const linkedinLogin = document.getElementById("linkedinLogin");

/* ==========================================
   Storage Keys
========================================== */

const TOKEN_KEY = CONFIG.STORAGE.TOKEN;

const USER_KEY = CONFIG.STORAGE.USER;

const REMEMBER_KEY = CONFIG.STORAGE.REMEMBER;

/* ==========================================
   Save Session
========================================== */

function saveSession(token, user, remember = false) {

    localStorage.setItem(TOKEN_KEY, token);

    localStorage.setItem(USER_KEY, JSON.stringify(user));

    if (remember) {

        localStorage.setItem(REMEMBER_KEY, "true");

    } else {

        localStorage.removeItem(REMEMBER_KEY);

    }

}

/* ==========================================
   Get User
========================================== */

export function getUser() {

    const user = localStorage.getItem(USER_KEY);

    return user ? JSON.parse(user) : null;

}

/* ==========================================
   Token
========================================== */

export function getToken() {

    return localStorage.getItem(TOKEN_KEY);

}

/* ==========================================
   Logged In
========================================== */

export function isLoggedIn() {

    return !!getToken();

}

/* ==========================================
   Validate Form
========================================== */

function validate() {

    const email = emailInput.value.trim();

    const password = passwordInput.value.trim();

    if (!Utils.isEmail(email)) {

        UI.toast("Enter a valid email", "warning");

        emailInput.focus();

        return false;

    }

    if (!Utils.isPassword(password)) {

        UI.toast("Password is too short", "warning");

        passwordInput.focus();

        return false;

    }

    return true;

}

/* ==========================================
   Login
========================================== */

export async function login(e) {

    e.preventDefault();

    if (!validate()) return;

    const button = loginForm.querySelector("button");

    UI.loadingButton(button, "Signing In...");

    try {

        const response = await api.post("/auth/login", {

            email: emailInput.value.trim(),

            password: passwordInput.value.trim()

        });

        saveSession(

            response.token,

            response.user,

            rememberCheckbox.checked

        );

        UI.toast("Login Successful", "success");

        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 1000);

    }

    catch (error) {

        console.error(error);

        UI.toast(

            error.message || "Login Failed",

            "error"

        );

    }

    finally {

        UI.resetButton(button);

    }

}

/* ==========================================
   Remember Me
========================================== */

function loadRemember() {

    if (

        localStorage.getItem(REMEMBER_KEY) === "true"

    ) {

        rememberCheckbox.checked = true;

    }

}

/* ==========================================
   Password Toggle
========================================== */

function togglePasswordVisibility() {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    }

    else {

        passwordInput.type = "password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

}
function redirectSocial(provider) {
    window.location.href = `${CONFIG.API.BASE_URL}/auth/${provider}`;
}

function handleSocialCallback() {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    const token = params.get("token");
    const user = params.get("user");

    if (error) {
        UI.toast(decodeURIComponent(error), "error");
        window.history.replaceState({}, document.title, window.location.pathname);
        return;
    }

    if (token && user) {
        const parsedUser = JSON.parse(decodeURIComponent(user));
        saveSession(token, parsedUser, true);
        window.history.replaceState({}, document.title, window.location.pathname);
        UI.toast("Logged in successfully", "success");
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    }
}
/* ==========================================
   Event Listeners
========================================== */

if (loginForm) {

    loginForm.addEventListener(

        "submit",

        login

    );

}

if (googleLogin) {
    googleLogin.addEventListener("click", () => redirectSocial("google"));
}

if (githubLogin) {
    githubLogin.addEventListener("click", () => redirectSocial("github"));
}

if (linkedinLogin) {
    linkedinLogin.addEventListener("click", () => redirectSocial("linkedin"));
}

if (togglePassword) {

    togglePassword.addEventListener(

        "click",

        togglePasswordVisibility

    );

}

handleSocialCallback();

loadRemember();
/* ==========================================
   Logout
========================================== */

export function logout() {

    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(REMEMBER_KEY);

    UI.toast("Logged Out Successfully", "success");

    setTimeout(() => {

        window.location.href = "login.html";

    }, 800);

}

/* ==========================================
   Protect Dashboard
========================================== */

export function protectRoute() {

    if (!isLoggedIn()) {

        window.location.href = "login.html";

        return false;

    }

    return true;

}

/* ==========================================
   Verify Token
========================================== */

async function verifySession() {

    if (!isLoggedIn()) {

        return false;

    }

    try {

        await api.get("/auth/profile");

        return true;

    }

    catch (error) {

        localStorage.removeItem(TOKEN_KEY);

        localStorage.removeItem(USER_KEY);

        localStorage.removeItem(REMEMBER_KEY);

        return false;

    }

}

/* ==========================================
   Redirect Logged User
========================================== */

export async function redirectIfLoggedIn() {

    const valid = await verifySession();

    if (valid) {

        window.location.href = "dashboard.html";

    }

}

/* ==========================================
   Session Expiry Check
========================================== */

export function checkSession() {

    const token = getToken();

    if (!token) {

        logout();

        return;

    }

}

/* ==========================================
   User Profile
========================================== */

export function loadProfile() {

    const user = getUser();

    if (!user) return;

    const adminName = document.getElementById("adminName");

    if (adminName) {

        adminName.textContent = user.name;

    }

}

/* ==========================================
   Admin Role
========================================== */

export function isAdmin() {

    const user = getUser();

    if (!user) return false;

    return user.role === "admin";

}

/* ==========================================
   Auto Login
========================================== */

export function autoLogin() {

    return false;

}

/* ==========================================
   Auth Header
========================================== */

export function authHeader() {

    return {

        Authorization:

        `Bearer ${getToken()}`

    };

}

/* ==========================================
   Clear Session
========================================== */

export function clearSession() {

    localStorage.removeItem(TOKEN_KEY);

    localStorage.removeItem(USER_KEY);

}

/* ==========================================
   Refresh Session
========================================== */

export async function refreshProfile() {

    try {

        const profile = await api.get("/auth/profile");

        localStorage.setItem(

            USER_KEY,

            JSON.stringify(profile)

        );

        loadProfile();

    }

    catch (error) {

        console.error(error);

    }

}

/* ==========================================
   Keyboard Shortcuts
========================================== */

window.addEventListener("keydown", e => {

    // Enter submits login form
    if (

        e.key === "Enter" &&

        loginForm

    ) {

        loginForm.requestSubmit();

    }

});

/* ==========================================
   Initialize
========================================== */

(function initAuth() {

    // Protect dashboard pages
    if (

        window.location.pathname.includes("dashboard")

    ) {

        protectRoute();

        loadProfile();

        checkSession();

    }

})();

/* ==========================================
   Default Export
========================================== */

export default {

    login,

    logout,

    getUser,

    getToken,

    isLoggedIn,

    protectRoute,

    redirectIfLoggedIn,

    checkSession,

    loadProfile,

    isAdmin,

    autoLogin,

    authHeader,

    clearSession,

    refreshProfile

};