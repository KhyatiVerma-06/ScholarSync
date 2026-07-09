/**
 * ==========================================
 * ScholarSync Course Model
 * models/Course.js
 * ==========================================
 */

import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({

    name: {

        type: String,

        required: true,

        trim: true,

        unique: true

    },

    code: {

        type: String,

        required: true,

        uppercase: true,

        unique: true

    },

    duration: {

        type: String,

        required: true

    },

    description: {

        type: String,

        default: ""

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

const Course = mongoose.model("Course", courseSchema);

export default Course;