import express from "express";
import passport from "passport";

import {
    login,
    register,
    profile,
    updateProfile,
    changePassword,
    socialCallback
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { buildMockSocialProfile, createOrFindUser, isSocialProviderConfigured } from "../config/passport.js";

const router = express.Router();

const handleSocialAuth = async (req, res, next, provider) => {
    try {
        if (!isSocialProviderConfigured(provider)) {
            const mockProfile = buildMockSocialProfile(provider);
            const user = await createOrFindUser(mockProfile);
            req.user = user;
            return socialCallback(req, res);
        }

        return passport.authenticate(provider, {
            scope: provider === "google" ? ["profile", "email"] : provider === "github" ? ["user:email"] : ["r_emailaddress", "r_liteprofile"],
            state: provider === "linkedin"
        })(req, res, next);
    } catch (error) {
        return next(error);
    }
};

router.post("/login", login);
router.post("/register", register);

router.get("/google", (req, res, next) => handleSocialAuth(req, res, next, "google"));

router.get("/google/callback", async (req, res, next) => {
    if (!isSocialProviderConfigured("google")) {
        const mockProfile = buildMockSocialProfile("google");
        const user = await createOrFindUser(mockProfile);
        req.user = user;
        return socialCallback(req, res);
    }

    return passport.authenticate("google", {
        failureRedirect: "/login.html",
        session: false
    })(req, res, next);
});

router.get("/github", (req, res, next) => handleSocialAuth(req, res, next, "github"));

router.get("/github/callback", async (req, res, next) => {
    if (!isSocialProviderConfigured("github")) {
        const mockProfile = buildMockSocialProfile("github");
        const user = await createOrFindUser(mockProfile);
        req.user = user;
        return socialCallback(req, res);
    }

    return passport.authenticate("github", {
        failureRedirect: "/login.html",
        session: false
    })(req, res, next);
});

router.get("/linkedin", (req, res, next) => handleSocialAuth(req, res, next, "linkedin"));

router.get("/linkedin/callback", async (req, res, next) => {
    if (!isSocialProviderConfigured("linkedin")) {
        const mockProfile = buildMockSocialProfile("linkedin");
        const user = await createOrFindUser(mockProfile);
        req.user = user;
        return socialCallback(req, res);
    }

    return passport.authenticate("linkedin", {
        failureRedirect: "/login.html",
        session: false
    })(req, res, next);
});

router.get(

    "/profile",

    authMiddleware,

    profile

);
router.put(

"/profile",

authMiddleware,

updateProfile

);

router.put(

"/change-password",

authMiddleware,

changePassword

);

export default router;
