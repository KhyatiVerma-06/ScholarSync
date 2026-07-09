/**
 * ==========================================
 * ScholarSync Course Controller
 * controllers/courseController.js
 * ==========================================
 */

import Course from "../models/courses.js";
import Activity from "../models/activityModel.js";
/* ==========================================
   Get All Courses
========================================== */

export const getCourses = async (req, res) => {

    try {

        const { search } = req.query;

        let query = {};

        if (search) {

            query.$or = [

                {
                    name: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    code: {
                        $regex: search,
                        $options: "i"
                    }
                }

            ];

        }

        const courses = await Course
            .find(query)
            .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,

            count: courses.length,

            data: courses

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
   Get Single Course
========================================== */

export const getCourse = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course not found"

            });

        }

        res.status(200).json({

            success: true,

            data: course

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
   Create Course
========================================== */

export const createCourse = async (req, res) => {

    try {

        const {

            name,

            code,

            duration,

            description,

            status

        } = req.body;

        if (!name || !code || !duration) {

            return res.status(400).json({

                success: false,

                message: "Please fill all required fields"

            });

        }

        const exists = await Course.findOne({

            $or: [

                { name },

                { code }

            ]

        });

        if (exists) {

            return res.status(400).json({

                success: false,

                message: "Course already exists"

            });

        }

        const course = await Course.create({


            name,

            code,

            duration,

            description,

            status

        });

        await Activity.create({
            type: "Course",
            action: "Created",
            message: `${course.name} course created`
        });
        res.status(201).json({

            success: true,

            message: "Course created successfully",

            data: course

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
   Update Course
========================================== */

export const updateCourse = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course not found"

            });

        }

        const updatedCourse = await Course.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true,

                runValidators: true

            }

        );

        await Activity.create({
            type: "Course",
            action: "Updated",
            message: `${updatedCourse.name} course updated`
        });

        res.status(200).json({

            success: true,

            message: "Course updated successfully",

            data: updatedCourse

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
   Delete Course
========================================== */

export const deleteCourse = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course not found"

            });

        }

        await Course.findByIdAndDelete(req.params.id);

        await Activity.create({
            type: "Course",
            action: "Deleted",
            message: `${course.name} course deleted`
        });

        res.status(200).json({

            success: true,

            message: "Course deleted successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};