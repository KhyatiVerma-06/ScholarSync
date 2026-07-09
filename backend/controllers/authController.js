/**
 * ==========================================
 * ScholarSync Authentication Controller
 * controllers/authController.js
 * ==========================================
 */

import jwt from "jsonwebtoken";
import User from "../models/user.js";

/* ==========================================
   Generate JWT Token
========================================== */

const generateToken = (id) => {

    return jwt.sign(

        { id },

        process.env.JWT_SECRET,

        {

            expiresIn: "7d"

        }

    );

};

/* ==========================================
   Login
========================================== */

export const register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({

                success: false,

                message: "Name, Email and Password are required"

            });

        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({

                success: false,

                message: "Email already registered"

            });

        }

        const user = await User.create({

            name,

            email,

            password,

            role: "admin"

        });

        res.status(201).json({

            success: true,

            message: "Registration Successful",

            token: generateToken(user._id),

            user: {

                id: user._id,

                name: user.name,

                email: user.email,

                role: user.role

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

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success: false,

                message: "Email and Password are required"

            });

        }

        const user = await User.findOne({

            email

        });

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email"

            });

        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Password"

            });

        }

        res.status(200).json({

            success: true,

            message: "Login Successful",

            token: generateToken(user._id),

            user: {

                id: user._id,

                name: user.name,

                email: user.email,

                role: user.role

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

export const socialCallback = async (req, res) => {
    try {
        const user = req.user;
        if (!user) {
            return res.redirect("/login.html");
        }

        const token = generateToken(user._id);
        const serializedUser = encodeURIComponent(JSON.stringify({
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }));

        return res.redirect(`/login.html?token=${token}&user=${serializedUser}`);
    } catch (error) {
        console.error(error);
        return res.redirect("/login.html");
    }
};


/* ==========================================
   Get Profile
========================================== */

export const profile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json(user);

    }

    catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

/* ==========================================
   Update Profile
========================================== */

export const updateProfile = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            gender,
            address
        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        user.name = name;
        user.email = email;
        user.phone = phone;
        user.gender = gender;
        user.address = address;

        await user.save();

        res.status(200).json({

            success: true,
            message: "Profile Updated Successfully",
            user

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
   Change Password
========================================== */

export const changePassword = async (req, res) => {

    try {

        const {

            currentPassword,
            newPassword

        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        const match = await user.comparePassword(currentPassword);

        if (!match) {

            return res.status(400).json({

                success: false,
                message: "Current Password is incorrect"

            });

        }

        user.password = newPassword;

        await user.save();

        res.status(200).json({

            success: true,
            message: "Password Changed Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};