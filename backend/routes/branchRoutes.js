/**
 * ==========================================
 * ScholarSync Branch Routes
 * routes/branchRoutes.js
 * ==========================================
 */

import express from "express";

import {

    getBranches,

    getBranch,

    createBranch,

    updateBranch,

    deleteBranch

} from "../controllers/branchController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* ==========================================
   Protected Routes
========================================== */

// Get All Branches
router.get(
    "/",
    authMiddleware,
    getBranches
);

// Get Single Branch
router.get(
    "/:id",
    authMiddleware,
    getBranch
);

// Create Branch
router.post(
    "/",
    authMiddleware,
    createBranch
);

// Update Branch
router.put(
    "/:id",
    authMiddleware,
    updateBranch
);

// Delete Branch
router.delete(
    "/:id",
    authMiddleware,
    deleteBranch
);

export default router;