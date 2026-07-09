/**
 * ==========================================
 * ScholarSync Course Routes
 * routes/courseRoutes.js
 * ==========================================
 */

import express from "express";

import {

    getCourses,

    getCourse,

    createCourse,

    updateCourse,

    deleteCourse

} from "../controllers/courseController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* ==========================================
   Protected Routes
========================================== */

// Get All Courses
router.get(
    "/",
    authMiddleware,
    getCourses
);

// Get Single Course
router.get(
    "/:id",
    authMiddleware,
    getCourse
);

// Create Course
router.post(
    "/",
    authMiddleware,
    createCourse
);

// Update Course
router.put(
    "/:id",
    authMiddleware,
    updateCourse
);

// Delete Course
router.delete(
    "/:id",
    authMiddleware,
    deleteCourse
);

export default router;