/**
 * ==========================================
 * ScholarSync Theme Manager
 * theme.js
 * ==========================================
 */

import { CONFIG } from "./config.js";
import UI from "./ui.js";

const STORAGE_KEY = CONFIG.STORAGE.THEME;

const body = document.body;

const themeButton = document.getElementById("themeToggle");

/* ==========================================
   Load Theme
========================================== */

export function loadTheme(){

    const theme = localStorage.getItem(STORAGE_KEY);

    if(theme==="dark"){

        body.classList.add("dark");

        updateIcon(true);

    }

}

/* ==========================================
   Toggle Theme
========================================== */

export function toggleTheme(){

    body.classList.toggle("dark");

    const dark = body.classList.contains("dark");

    localStorage.setItem(

        STORAGE_KEY,

        dark ? "dark" : "light"

    );

    updateIcon(dark);

    UI.toast(

        dark ?

        "Dark Mode Enabled"

        :

        "Light Mode Enabled",

        "success"

    );

}

/* ==========================================
   Icon
========================================== */

function updateIcon(dark){

    if(!themeButton) return;

    themeButton.innerHTML = dark

    ?

    `<i class="fas fa-sun"></i>`

    :

    `<i class="fas fa-moon"></i>`;

}

/* ==========================================
   Init
========================================== */

if(themeButton){

themeButton.addEventListener(

"click",

toggleTheme

);

}

loadTheme();

/* ==========================================
   Export
========================================== */

export default{

loadTheme,

toggleTheme

};