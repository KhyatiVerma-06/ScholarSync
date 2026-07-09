import { CONFIG } from "./config.js";
import api from "./api.js";
import UI from "./ui.js";
import Utils from "./utils.js";

const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

function validate() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!name) {
        UI.toast("Enter your name", "warning");
        nameInput.focus();
        return false;
    }

    if (!Utils.isEmail(email)) {
        UI.toast("Enter a valid email", "warning");
        emailInput.focus();
        return false;
    }

    if (!Utils.isPassword(password)) {
        UI.toast("Password must be at least 6 characters", "warning");
        passwordInput.focus();
        return false;
    }

    return true;
}

async function register(event) {
    event.preventDefault();

    if (!validate()) return;

    const button = registerForm.querySelector("button");
    UI.loadingButton(button, "Creating account...");

    try {
        const response = await api.post("/auth/register", {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            password: passwordInput.value.trim()
        });

        localStorage.setItem(CONFIG.STORAGE.TOKEN, response.token);
        localStorage.setItem(CONFIG.STORAGE.USER, JSON.stringify(response.user));

        UI.toast("Registration successful", "success");
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    } catch (error) {
        UI.toast(error.message || "Registration failed", "error");
    } finally {
        UI.resetButton(button);
    }
}

function togglePasswordVisibility() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");
    }
}

if (registerForm) {
    registerForm.addEventListener("submit", register);
}

if (togglePassword) {
    togglePassword.addEventListener("click", togglePasswordVisibility);
}
