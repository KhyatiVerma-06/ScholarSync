/**
 * ==========================================
 * ScholarSync Create Admin
 * utils/createAdmin.js
 * ==========================================
 */

import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const createAdmin = async () => {

    try {

        await connectDB();

        const adminExists = await User.findOne({

            email: "admin@scholarsync.com"

        });

        if (adminExists) {

            console.log("✅ Admin already exists");

            process.exit();

        }

        const admin = await User.create({

            name: "Administrator",

            email: "admin@scholarsync.com",

            password: "admin123",

            role: "admin"

        });

        console.log("====================================");
        console.log("🎉 Admin Created Successfully");
        console.log("Email    : admin@scholarsync.com");
        console.log("Password : admin123");
        console.log("====================================");

        process.exit();

    }

    catch (error) {

        console.error(error);

        process.exit(1);

    }

};

createAdmin();