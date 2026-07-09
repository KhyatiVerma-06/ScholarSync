/**
 * ==========================================
 * ScholarSync Dashboard Controller
 * ==========================================
 */

import Course from "../models/courses.js";
import Branch from "../models/branch.js";
import Student from "../models/student.js";

/* ==========================================
   Dashboard Analytics
========================================== */

export const getDashboardAnalytics = async (req, res) => {

    try {

        /* =============================
           Total Counts
        ============================== */

        const totalCourses = await Course.countDocuments();

        const totalBranches = await Branch.countDocuments();

        const totalStudents = await Student.countDocuments();

        /* =============================
           Active Students
        ============================== */

        const activeStudents = await Student.countDocuments({

            status: "Active"

        });

        const inactiveStudents = await Student.countDocuments({

            status: "Inactive"

        });

        /* =============================
           Course Distribution
        ============================== */

        const courseDistribution = await Branch.aggregate([

            {
                $lookup: {
                    from: "courses",
                    localField: "courseId",
                    foreignField: "_id",
                    as: "course"
                }
            },

            {
                $unwind: "$course"
            },

            {
                $group: {

                    _id: "$course.name",

                    totalBranches: {

                        $sum: 1

                    }

                }

            }

        ]);

        /* =============================
           Branch Distribution
        ============================== */

        const branchDistribution = await Student.aggregate([

            {
                $lookup: {

                    from: "branches",

                    localField: "branchId",

                    foreignField: "_id",

                    as: "branch"

                }

            },

            {

                $unwind: "$branch"

            },

            {

                $group: {

                    _id: "$branch.name",

                    totalStudents: {

                        $sum: 1

                    }

                }

            }

        ]);

        /* =============================
           Student Growth
        ============================== */

        const studentGrowth = await Student.aggregate([

            {

                $group: {

                    _id: {

                        year: {

                            $year: "$createdAt"

                        },

                        month: {

                            $month: "$createdAt"

                        }

                    },

                    students: {

                        $sum: 1

                    }

                }

            },

            {

                $sort: {

                    "_id.year": 1,

                    "_id.month": 1

                }

            }

        ]);

        /* =============================
           Response
        ============================== */

        res.status(200).json({

            success: true,

            analytics: {

                totalCourses,

                totalBranches,

                totalStudents,

                activeStudents,

                inactiveStudents,

                courseDistribution,

                branchDistribution,

                studentGrowth

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};