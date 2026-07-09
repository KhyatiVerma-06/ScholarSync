/**
 * ==========================================
 * ScholarSync Branch Model
 * models/Branch.js
 * ==========================================
 */

import mongoose from "mongoose";

const branchSchema = new mongoose.Schema({

    name: {

        type: String,

        required: true,

        trim: true

    },

    courseId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Course",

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

const Branch = mongoose.model("Branch", branchSchema);

export default Branch;