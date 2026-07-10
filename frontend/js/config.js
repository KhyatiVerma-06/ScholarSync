/**
 * ==========================================
 * ScholarSync Configuration
 * frontend/js/config.js
 * ==========================================
 */


const CONFIG = Object.freeze({

    // ======================================
    // Application
    // ======================================

    APP_NAME: "ScholarSync",

    APP_VERSION: "1.0.0",

    COMPANY: "ScholarSync",

    COPYRIGHT: `© ${new Date().getFullYear()} ScholarSync`,

    // ======================================
    // API
    // ======================================

    API: {

        BASE_URL: "https://scholarsync-backend-c15n.onrender.com/api",

        TIMEOUT: 10000

    },

    // ======================================
    // Local Storage Keys
    // ======================================

    STORAGE: {

        TOKEN: "scholarsync_token",

        USER: "scholarsync_user",

        THEME: "scholarsync_theme",

        REMEMBER: "scholarsync_remember"

    },

    // ======================================
    // Default Pagination
    // ======================================

    PAGINATION: {

        PAGE: 1,

        LIMIT: 10

    },

    // ======================================
    // Dashboard
    // ======================================

    DASHBOARD: {

        AUTO_REFRESH: 300000, // 5 minutes

        ANIMATION_SPEED: 20

    },

    // ======================================
    // Validation
    // ======================================

    VALIDATION: {

        MIN_PASSWORD: 6,

        PHONE_LENGTH: 10

    },

    // ======================================
    // Default Theme
    // ======================================

    THEME: {

        DEFAULT: "light"

    }

});

/**
 * API URL
 */


export const API_URL = CONFIG.API.BASE_URL;

/**
 * Storage Keys
 */

export const STORAGE = CONFIG.STORAGE;

/**
 * Theme
 */

export const DEFAULT_THEME = CONFIG.THEME.DEFAULT;

/**
 * Dashboard Settings
 */

export const DASHBOARD = CONFIG.DASHBOARD;

/**
 * Validation Rules
 */

export const VALIDATION = CONFIG.VALIDATION;

/**
 * Main Config
 */

export { CONFIG };

export default CONFIG;