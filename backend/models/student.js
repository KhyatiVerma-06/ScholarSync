/**
 * ==========================================
 * ScholarSync Student Model
 * models/Student.js
 * ==========================================
 */

import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

    name: {

        type: String,

        required: true,

        trim: true

    },

    email: {

        type: String,

        required: true,

        unique: true,

        lowercase: true

    },

    phone: {

        type: String,

        required: true

    },

    address: {

        type: String,

        default: ""

    },

    photo: {

        type: String,

        default: ""

    },

    gender: {

        type: String,

        enum: ["Male", "Female", "Other"],

        default: "Male"

    },

    dob: {

        type: Date

    },

    admissionDate: {

        type: Date,

        default: Date.now

    },

    branchId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Branch",

        required: true

    },

    status: {

        type: String,

        enum: ["Active", "Inactive"],

        default: "Active"

    }

},
{
    timestamps: true
});

const Student = mongoose.model("Student", studentSchema);

export default Student;