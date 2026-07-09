/**
 * ==========================================
 * ScholarSync Utility Library
 * frontend/js/utils.js
 * ==========================================
 */

import { CONFIG } from "./config.js";

/* ============================
   DOM Helpers
============================ */

export const $ = (selector) => document.querySelector(selector);

export const $$ = (selector) =>
    document.querySelectorAll(selector);

/* ============================
   Validation
============================ */

export function isEmail(email) {

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

export function isPhone(phone) {

    return /^[6-9]\d{9}$/.test(phone);

}

export function isPassword(password) {

    return password.length >=
        CONFIG.VALIDATION.MIN_PASSWORD;

}

/* ============================
   String Helpers
============================ */

export function capitalize(text) {

    if (!text) return "";

    return text
        .charAt(0)
        .toUpperCase() +
        text.slice(1);

}

export function slug(text) {

    return text
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "");

}

/* ============================
   Date
============================ */

export function formatDate(date) {

    return new Date(date)
        .toLocaleDateString("en-IN", {

            day: "2-digit",

            month: "short",

            year: "numeric"

        });

}

export function formatTime(date) {

    return new Date(date)
        .toLocaleTimeString();

}

/* ============================
   Random
============================ */

export function randomID(length = 8) {

    return Math.random()

        .toString(36)

        .substring(2, length + 2);

}

export function randomColor() {

    return "#" +

        Math.floor(Math.random() * 16777215)

        .toString(16);

}

/* ============================
   Sleep
============================ */

export function sleep(ms) {

    return new Promise(resolve =>

        setTimeout(resolve, ms)

    );

}

/* ============================
   Deep Clone
============================ */

export function clone(data) {

    return structuredClone(data);

}

/* ============================
   Debounce
============================ */

export function debounce(fn, delay = 400) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            fn(...args);

        }, delay);

    };

}

/* ============================
   Throttle
============================ */

export function throttle(fn, delay = 300) {

    let wait = false;

    return (...args) => {

        if (wait) return;

        fn(...args);

        wait = true;

        setTimeout(() => {

            wait = false;

        }, delay);

    };

}

/* ============================
   Clipboard
============================ */

export async function copy(text) {

    await navigator.clipboard.writeText(text);

}

/* ============================
   Download JSON
============================ */

export function downloadJSON(data, filename) {

    const blob = new Blob(

        [JSON.stringify(data, null, 2)],

        { type: "application/json" }

    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = filename;

    a.click();

    URL.revokeObjectURL(url);

}

/* ============================
   Download CSV
============================ */

export function downloadCSV(rows, filename) {

    const csv = rows
        .map(r => r.join(","))
        .join("\n");

    const blob = new Blob(

        [csv],

        { type: "text/csv" }

    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = filename;

    a.click();

}

/* ============================
   File Size
============================ */

export function fileSize(bytes) {

    if (bytes < 1024)

        return bytes + " B";

    if (bytes < 1024 * 1024)

        return (bytes / 1024)

            .toFixed(2) + " KB";

    return (bytes / 1024 / 1024)

        .toFixed(2) + " MB";

}

/* ============================
   Local Storage
============================ */

export const storage = {

    set(key, value) {

        localStorage.setItem(

            key,

            JSON.stringify(value)

        );

    },

    get(key) {

        const value =

            localStorage.getItem(key);

        return value

            ? JSON.parse(value)

            : null;

    },

    remove(key) {

        localStorage.removeItem(key);

    },

    clear() {

        localStorage.clear();

    }

};

/* ============================
   Search
============================ */

export function search(array, keyword, fields) {

    keyword = keyword.toLowerCase();

    return array.filter(item =>

        fields.some(field =>

            String(item[field])

                .toLowerCase()

                .includes(keyword)

        )

    );

}

/* ============================
   Avatar
============================ */

export function avatar(name) {

    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
        name
    )}&background=5B5FEF&color=fff`;

}

/* ============================
   Currency
============================ */

export function currency(amount) {

    return new Intl.NumberFormat(

        "en-IN",

        {

            style: "currency",

            currency: "INR"

        }

    ).format(amount);

}

/* ============================
   Number Formatter
============================ */

export function number(value) {

    return new Intl.NumberFormat(

        "en-IN"

    ).format(value);

}

/* ============================
   Scroll
============================ */

export function scrollTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/* ============================
   Export
============================ */

export default {

    $,

    $$,

    isEmail,

    isPhone,

    isPassword,

    capitalize,

    slug,

    formatDate,

    formatTime,

    randomID,

    randomColor,

    sleep,

    clone,

    debounce,

    throttle,

    copy,

    downloadJSON,

    downloadCSV,

    fileSize,

    storage,

    search,

    avatar,

    currency,

    number,

    scrollTop

};