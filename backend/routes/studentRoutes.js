/**
 * ==========================================
 * ScholarSync Student Routes
 * routes/studentRoutes.js
 * ==========================================
 */

import express from "express";

import {

    getStudents,

    getStudent,

    createStudent,

    updateStudent,

    deleteStudent

} from "../controllers/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* ==========================================
   Protected Routes
========================================== */

// Get All Students
router.get(
    "/",
    authMiddleware,
    getStudents
);

// Get Student By ID
router.get(
    "/:id",
    authMiddleware,
    getStudent
);

// Create Student
router.post(
    "/",
    authMiddleware,
    createStudent
);

// Update Student
router.put(
    "/:id",
    authMiddleware,
    updateStudent
);

// Delete Student
router.delete(
    "/:id",
    authMiddleware,
    deleteStudent
);

export default router;