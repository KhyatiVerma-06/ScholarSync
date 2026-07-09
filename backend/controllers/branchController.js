/**
 * ==========================================
 * ScholarSync Branch Controller
 * controllers/branchController.js
 * ==========================================
 */

import Branch from "../models/branch.js";
import Course from "../models/courses.js";
import Activity from "../models/activityModel.js";


/* ==========================================
   Get All Branches
========================================== */

export const getBranches = async (req, res) => {

    try {

        const { search, courseId } = req.query;

        let query = {};

        if (courseId) {

            query.courseId = courseId;

        }

        if (search) {

            query.name = {

                $regex: search,

                $options: "i"

            };

        }

        const branches = await Branch.find(query)

            .populate("courseId", "name code")

            .sort({

                createdAt: -1

            });

        res.status(200).json({

            success: true,

            count: branches.length,

            data: branches

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/* ==========================================
   Get Single Branch
========================================== */

export const getBranch = async (req, res) => {

    try {

        const branch = await Branch.findById(req.params.id)

            .populate("courseId");

        if (!branch) {

            return res.status(404).json({

                success: false,

                message: "Branch not found"

            });

        }

        res.status(200).json({

            success: true,

            data: branch

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/* ==========================================
   Create Branch
========================================== */

export const createBranch = async (req, res) => {

    try {

        const {

            name,

            courseId,

            description,

            status

        } = req.body;

        if (!name || !courseId) {

            return res.status(400).json({

                success: false,

                message: "Name and Course are required"

            });

        }

        const course = await Course.findById(courseId);

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course not found"

            });

        }

        const exists = await Branch.findOne({

            name,

            courseId

        });

        if (exists) {

            return res.status(400).json({

                success: false,

                message: "Branch already exists"

            });

        }

        const branch = await Branch.create({

            name,

            courseId,

            description,

            status

        });
        await Activity.create({
            type: "Branch",
            action: "Created",
            message: `${branch.name} branch created`
        });

        res.status(201).json({

            success: true,

            message: "Branch created successfully",

            data: branch

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/* ==========================================
   Update Branch
========================================== */

export const updateBranch = async (req, res) => {

    try {

        const branch = await Branch.findById(req.params.id);

        if (!branch) {

            return res.status(404).json({

                success: false,

                message: "Branch not found"

            });

        }

        const updatedBranch = await Branch.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true,

                runValidators: true

            }

        );

        await Activity.create({
            type: "Branch",
            action: "Updated",
            message: `${updatedBranch.name} branch updated`
        });
        res.status(200).json({

            success: true,

            message: "Branch updated successfully",

            data: updatedBranch

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/* ==========================================
   Delete Branch
========================================== */

export const deleteBranch = async (req, res) => {

    try {

        const branch = await Branch.findById(req.params.id);

        if (!branch) {

            return res.status(404).json({

                success: false,

                message: "Branch not found"

            });

        }

        await Activity.create({
            type: "Branch",
            action: "Deleted",
            message: `${branch.name} branch deleted`
        });
        await branch.deleteOne();

        res.status(200).json({

            success: true,

            message: "Branch deleted successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};