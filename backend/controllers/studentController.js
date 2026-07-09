/**
 * ==========================================
 * ScholarSync Student Controller
 * controllers/studentController.js
 * ==========================================
 */
import Activity from "../models/activityModel.js";
import Student from "../models/student.js";
import Branch from "../models/branch.js";

/* ==========================================
   Get All Students
========================================== */

export const getStudents = async (req, res) => {

    try {

        const {

            search,

            branchId,

            page = 1,

            limit = 10

        } = req.query;

        let query = {};

        if (branchId) {

            query.branchId = branchId;

        }

        if (search) {

            query.$or = [

                {
                    name: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    email: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    phone: {
                        $regex: search,
                        $options: "i"
                    }
                }

            ];

        }

        const total = await Student.countDocuments(query);

        const students = await Student.find(query)

            .populate({

                path: "branchId",

                populate: {

                    path: "courseId",

                    select: "name code"

                }

            })

            .sort({

                createdAt: -1

            })

            .skip((page - 1) * limit)

            .limit(Number(limit));

        res.status(200).json({

            success: true,

            total,

            page: Number(page),

            pages: Math.ceil(total / limit),

            data: students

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
   Get Student By ID
========================================== */

export const getStudent = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id)

            .populate({

                path: "branchId",

                populate: {

                    path: "courseId"

                }

            });

        if (!student) {

            return res.status(404).json({

                success: false,

                message: "Student not found"

            });

        }

        res.status(200).json({

            success: true,

            data: student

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
   Create Student
========================================== */

export const createStudent = async (req, res) => {

    try {

        const {

            name,

            email,

            phone,

            address,

            gender,

            dob,

            admissionDate,

            branchId,

            status

        } = req.body;

        if (

            !name ||

            !email ||

            !phone ||

            !branchId

        ) {

            return res.status(400).json({

                success: false,

                message: "Please fill all required fields"

            });

        }

        const branch = await Branch.findById(branchId);

        if (!branch) {

            return res.status(404).json({

                success: false,

                message: "Branch not found"

            });

        }

        const emailExists = await Student.findOne({

            email

        });

        if (emailExists) {

            return res.status(400).json({

                success: false,

                message: "Email already exists"

            });

        }

        const student = await Student.create({

            name,

            email,

            phone,

            address,

            gender,

            dob,

            admissionDate,

            branchId,

            status,

            photo: ""

        });

        await Activity.create({
            type: "Student",
            action: "Added",
            message: `${student.name} was added`
        });

        res.status(201).json({

            success: true,

            message: "Student created successfully",

            data: student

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
   Update Student
========================================== */
export const updateStudent = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        if (!student) {

            return res.status(404).json({
                success: false,
                message: "Student not found"
            });

        }

        const updatedStudent = await Student.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        await Activity.create({
            type: "Student",
            action: "Updated",
            message: `${updatedStudent.name} was updated`
        });

        res.status(200).json({

            success: true,
            message: "Student updated successfully",
            data: updatedStudent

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
   Delete Student
========================================== */

export const deleteStudent = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);


        if (!student) {

            return res.status(404).json({

                success: false,

                message: "Student not found"

            });

        }

        await Activity.create({
            type: "Student",
            action: "Deleted",
            message: `${student.name} was deleted`
        });

        await student.deleteOne();

        res.status(200).json({

            success: true,
            message: "Student deleted successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};