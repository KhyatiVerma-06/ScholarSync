/**
 * ==========================================
 * ScholarSync User Model
 * models/User.js
 * ==========================================
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({

    name: {

        type: String,

        required: true,

        trim: true

    },

    email: {

        type: String,

        required: true,

        unique: true,

        lowercase: true,

        trim: true

    },

    password: {

        type: String,

        required: true,

        minlength: 6

    },

    phone: {
        type: String,
        default: ""
    },

    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        default: "Male"
    },

    address: {
        type: String,
        default: ""
    },

    profilePhoto: {
        type: String,
        default: ""
    },

    role: {
        type: String,
        enum: ["admin"],
        default: "admin"
    }

},
    {
        timestamps: true
    });

/* ==========================================
   Hash Password Before Save
========================================== */

userSchema.pre("save", async function (next) {

    if (!this.isModified("password")) {

        return next();

    }

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(

        this.password,

        salt

    );

    next();

});

/* ==========================================
   Compare Password
========================================== */

userSchema.methods.comparePassword = async function (password) {

    return await bcrypt.compare(

        password,

        this.password

    );

};

const User = mongoose.model(

    "User",

    userSchema

);

export default User;