/**
 * ==========================================
 * ScholarSync Backend Server
 * server.js
 * ==========================================
 */

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import branchRoutes from "./routes/branchRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

const passport = (await import("passport")).default;
await import("./config/passport.js");

const frontendPath = path.join(__dirname, "..", "frontend");

const app = express();

/* ==========================================
   Database
========================================== */

connectDB();

/* ==========================================
   Middleware
========================================== */

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.use(session({
    secret: process.env.SESSION_SECRET || "ScholarSyncSessionSecret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(passport.initialize());
app.use(passport.session());
app.use(express.static(frontendPath));

app.get("/login.html", (req, res) => {
    res.sendFile(path.join(frontendPath, "login.html"));
});

app.get("/register.html", (req, res) => {
    res.sendFile(path.join(frontendPath, "register.html"));
});

app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(frontendPath, "dashboard.html"));
});

/* ==========================================
   Routes
========================================== */

app.get("/", (req, res) => {

    res.json({

        success: true,

        application: "ScholarSync",

        version: "1.0.0",

        message: "Backend Running Successfully"

    });

});

app.use("/api/auth", authRoutes);

app.use("/api/course", courseRoutes);

app.use("/api/branch", branchRoutes);

app.use("/api/student", studentRoutes);

app.use("/api/activity", activityRoutes);

app.use("/api/dashboard", dashboardRoutes);

/* ==========================================
   404
========================================== */

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});

/* ==========================================
   Error Handler
========================================== */

app.use((err, req, res, next) => {

    console.error(err);

    res.status(500).json({

        success: false,

        message: err.message ||

            "Internal Server Error"

    });

});

/* ==========================================
   Server
========================================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `🚀 ScholarSync Server Running on Port ${PORT}`
    );

});