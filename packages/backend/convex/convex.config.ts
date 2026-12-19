import rateLimiter from "@convex-dev/rate-limiter/convex.config.js";
import resend from "@convex-dev/resend/convex.config.js";
import { defineApp } from "convex/server";
import { v } from "convex/values";
import betterAuth from "./betterAuth/convex.config";

const app = defineApp({
  env: {
    SITE_URL: v.string(),
    TRUSTED_ORIGINS: v.optional(v.string()),
    RESEND_API_KEY: v.string(),
    ADMIN_EMAILS: v.optional(v.string()),
    ADMIN_INVITE_CODE: v.optional(v.string()),
  },
});
app.use(betterAuth);
app.use(resend);
app.use(rateLimiter);

export default app;
