/**
 * ==========================================
 * ScholarSync UI Manager
 * frontend/js/ui.js
 * ==========================================
 */

class UI {

    // ============================
    // Loader
    // ============================

    static showLoader() {

        const loader = document.getElementById("loading");

        if (loader)

            loader.style.display = "flex";

    }

    static hideLoader() {

        const loader = document.getElementById("loading");

        if (loader)

            loader.style.display = "none";

    }

    // ============================
    // Toast
    // ============================

    static toast(message, type = "success") {

        let container = document.getElementById("toastContainer");

        if (!container) {
            container = document.createElement("div");
            container.id = "toastContainer";
            document.body.appendChild(container);
        }

        const toast = document.createElement("div");

        toast.className = `toast ${type}`;

        toast.innerHTML = `

        <strong>${type.toUpperCase()}</strong>

        <p>${message}</p>

        `;

        container.appendChild(toast);

        setTimeout(() => {

            toast.remove();

        }, 3500);

    }

    // ============================
    // Modal
    // ============================

    static openModal(id) {

        const modal =

            document.getElementById(id);

        if (!modal) return;

        modal.style.display = "flex";

    }

    static closeModal(id) {

        const modal =

            document.getElementById(id);

        if (!modal) return;

        modal.style.display = "none";

    }

    // ============================
    // Confirm
    // ============================

    static confirm(message) {

        return window.confirm(message);

    }

    // ============================
    // Empty State
    // ============================

    static empty(container, icon, title, text) {

        container.innerHTML = `

        <div class="empty">

            <i class="${icon}"></i>

            <h2>${title}</h2>

            <p>${text}</p>

        </div>

        `;

    }

    // ============================
    // Counter Animation
    // ============================

    static animateCounter(element, target) {

        if (!element) return;

        let current = 0;

        const step = Math.ceil(target / 40);

        const timer = setInterval(() => {

            current += step;

            if (current >= target) {

                current = target;

                clearInterval(timer);

            }

            element.textContent = current;

        }, 20);

    }

    // ============================
    // Reset Form
    // ============================

    static resetForm(formId) {

        const form =

            document.getElementById(formId);

        if (form)

            form.reset();

    }

    // ============================
    // Disable Button
    // ============================

    static loadingButton(button, text) {

        button.dataset.original = button.innerHTML;

        button.disabled = true;

        button.innerHTML =

            `<i class="fas fa-spinner fa-spin"></i> ${text}`;

    }

    static resetButton(button) {

        button.disabled = false;

        button.innerHTML =

            button.dataset.original;

    }

}

export default UI;