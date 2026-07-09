/**
 * ==========================================
 * ScholarSync API Service
 * frontend/js/api.js
 * ==========================================
 */

import { CONFIG } from "./config.js";

class ApiService {

    constructor() {

        this.baseURL = CONFIG.API.BASE_URL;

    }

    // ============================
    // Headers
    // ============================

    getHeaders() {

        const token = localStorage.getItem(CONFIG.STORAGE.TOKEN);

        return {

            "Content-Type": "application/json",

            ...(token && {

                Authorization: `Bearer ${token}`

            })

        };

    }

    // ============================
    // Request
    // ============================

    async request(endpoint, options = {}) {

        const url = `${this.baseURL}${endpoint}`;

        try {

            const response = await fetch(url, {

                headers: this.getHeaders(),

                ...options

            });

            const data = await response.json();

            if (!response.ok) {

                throw new Error(

                    data.message ||

                    "Server Error"

                );

            }

            return data.data ?? data;

        }

        catch (error) {

            console.error(error);

            throw error;

        }

    }

    // ============================
    // GET
    // ============================

    get(endpoint) {

        return this.request(endpoint);

    }

    // ============================
    // POST
    // ============================

    post(endpoint, body) {

        return this.request(endpoint, {

            method: "POST",

            body: JSON.stringify(body)

        });

    }

    // ============================
    // PUT
    // ============================

    put(endpoint, body) {

        return this.request(endpoint, {

            method: "PUT",

            body: JSON.stringify(body)

        });

    }

    // ============================
    // DELETE
    // ============================

    delete(endpoint) {

        return this.request(endpoint, {

            method: "DELETE"

        });

    }

}

const api = new ApiService();

export default api;