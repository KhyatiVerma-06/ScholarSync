import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import { Strategy as LinkedInStrategy } from "passport-linkedin-oauth2";
import User from "../models/user.js";

const PLACEHOLDER_PATTERN = /^(your_|dummy-|changeme|replace-me)/i;

const hasConfiguredValue = (value) => {
    return typeof value === "string" && value.trim() !== "" && !PLACEHOLDER_PATTERN.test(value.trim());
};

export const isSocialProviderConfigured = (provider) => {
    switch (provider) {
        case "google":
            return hasConfiguredValue(process.env.GOOGLE_CLIENT_ID) && hasConfiguredValue(process.env.GOOGLE_CLIENT_SECRET);
        case "github":
            return hasConfiguredValue(process.env.GITHUB_CLIENT_ID) && hasConfiguredValue(process.env.GITHUB_CLIENT_SECRET);
        case "linkedin":
            return hasConfiguredValue(process.env.LINKEDIN_CLIENT_ID) && hasConfiguredValue(process.env.LINKEDIN_CLIENT_SECRET);
        default:
            return false;
    }
};

export const buildMockSocialProfile = (provider) => {
    const label = provider.charAt(0).toUpperCase() + provider.slice(1);
    const email = `${provider}-demo@scholarsync.local`;

    return {
        provider,
        id: `${provider}-demo-user`,
        displayName: `${label} Demo User`,
        emails: [{ value: email }],
        name: {
            givenName: `${label} Demo`,
            familyName: "User"
        }
    };
};

export const createOrFindUser = async (profile) => {
    const email = profile.emails?.[0]?.value?.toLowerCase();
    if (!email) {
        throw new Error("Social login did not return an email address.");
    }

    let user = await User.findOne({ email });
    if (user) return user;

    const displayName = profile.displayName || "";
    const name = displayName || [profile.name?.givenName, profile.name?.familyName].filter(Boolean).join(" ") || email;

    user = await User.create({
        name,
        email,
        password: `${profile.provider}:${profile.id}:${Date.now()}`,
        role: "admin"
    });

    return user;
};

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

if (isSocialProviderConfigured("google")) {
    passport.use(
        "google",
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                callbackURL: process.env.GOOGLE_CALLBACK_URL || "/api/auth/google/callback"
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    const user = await createOrFindUser(profile);
                    done(null, user);
                } catch (error) {
                    done(error);
                }
            }
        )
    );
} else {
    console.warn("Google OAuth is not configured. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.");
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    passport.use(
        "github",
        new GitHubStrategy(
            {
                clientID: process.env.GITHUB_CLIENT_ID,
                clientSecret: process.env.GITHUB_CLIENT_SECRET,
                callbackURL: process.env.GITHUB_CALLBACK_URL || "/api/auth/github/callback"
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    const user = await createOrFindUser(profile);
                    done(null, user);
                } catch (error) {
                    done(error);
                }
            }
        )
    );
} else {
    passport.use(
        "github",
        new GitHubStrategy(
            {
                clientID: "dummy-github-client-id",
                clientSecret: "dummy-github-client-secret",
                callbackURL: process.env.GITHUB_CALLBACK_URL || "/api/auth/github/callback"
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    const user = await createOrFindUser(profile);
                    done(null, user);
                } catch (error) {
                    done(error);
                }
            }
        )
    );
    console.warn("GitHub OAuth is not configured. Set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in .env.");
}

if (isSocialProviderConfigured("linkedin")) {
    passport.use(
        "linkedin",
        new LinkedInStrategy(
            {
                clientID: process.env.LINKEDIN_CLIENT_ID,
                clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
                callbackURL: process.env.LINKEDIN_CALLBACK_URL || "/api/auth/linkedin/callback",
                scope: ["r_liteprofile", "r_emailaddress"],
                state: true
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    const user = await createOrFindUser(profile);
                    done(null, user);
                } catch (error) {
                    done(error);
                }
            }
        )
    );
} else {
    console.warn("LinkedIn OAuth is not configured. Set LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET in .env.");
}
