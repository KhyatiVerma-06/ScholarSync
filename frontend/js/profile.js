//=========================================
// ScholarSync Profile
// profile.js
//=========================================

const API = "https://scholarsync-backend-c15n.onrender.com/api/auth";

document.addEventListener("DOMContentLoaded", () => {

    loadProfile();

    imagePreview();

    document
        .querySelector(".save-btn")
        .addEventListener("click", saveProfile);

    document
        .querySelector(".cancel-btn")
        .addEventListener("click", () => {

            window.location.href = "dashboard.html";

        });

});

//=========================================
// LOAD PROFILE
//=========================================

async function loadProfile() {

    try {

        const token = localStorage.getItem("scholarsync_token");

        const res = await fetch(`${API}/profile`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!res.ok) throw new Error("Unable to load profile");

        const user = await res.json();

        document.getElementById("name").value = user.name || "";
        document.getElementById("email").value = user.email || "";
        document.getElementById("phone").value = user.phone || "";
        document.getElementById("gender").value = user.gender || "Male";
        document.getElementById("address").value = user.address || "";

        if (user.profilePhoto) {

            document.getElementById("profilePreview").src =
                user.profilePhoto;

        }

    }

    catch (err) {

        console.error(err);

    }

}

//=========================================
// SAVE PROFILE
//=========================================

async function saveProfile() {

    try {

        const token = localStorage.getItem("scholarsync_token");

        const body = {

            name: document.getElementById("name").value,

            email: document.getElementById("email").value,

            phone: document.getElementById("phone").value,

            gender: document.getElementById("gender").value,

            address: document.getElementById("address").value

        };

        const res = await fetch(`${API}/profile`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify(body)

        });

        const data = await res.json();

        if (!res.ok) {

            return alert(data.message);

        }

        alert("Profile Updated Successfully");

    }

    catch (err) {

        console.error(err);

        alert("Unable to update profile");

    }

}

//=========================================
// CHANGE PASSWORD
//=========================================

async function changePassword() {

    const currentPassword =
        document.getElementById("currentPassword").value;

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (!currentPassword ||
        !newPassword ||
        !confirmPassword) {

        return alert("Please fill all password fields.");

    }

    if (newPassword !== confirmPassword) {

        return alert("Passwords do not match.");

    }

    try {

        const token = localStorage.getItem("scholarsync_token");

        const res = await fetch(`${API}/change-password`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                currentPassword,

                newPassword

            })

        });

        const data = await res.json();

        if (!res.ok) {

            return alert(data.message);

        }

        alert("Password Changed Successfully");

        document.getElementById("currentPassword").value = "";
        document.getElementById("newPassword").value = "";
        document.getElementById("confirmPassword").value = "";

    }

    catch (err) {

        console.error(err);

    }

}

//=========================================
// IMAGE PREVIEW
//=========================================

function imagePreview() {

    const button = document.getElementById("changePhoto");

    const input = document.getElementById("profileImage");

    const preview = document.getElementById("profilePreview");

    button.addEventListener("click", () => {

        input.click();

    });

    input.addEventListener("change", (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (event) {

            preview.src = event.target.result;

        };

        reader.readAsDataURL(file);

    });

}

//=========================================
// PASSWORD BUTTON
//=========================================

document

.querySelector(".save-btn")

.addEventListener("click", () => {

    changePassword();

});

//=========================================
// AUTO DARK MODE
//=========================================

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}