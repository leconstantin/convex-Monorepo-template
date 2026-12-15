import betterAuth from "@convex-dev/better-auth/convex.config";
import resend from "@convex-dev/resend/convex.config.js";
import { defineApp } from "convex/server";
import { v } from "convex/values";

const app = defineApp({
  env: {
    SITE_URL: v.string(),
    TRUSTED_ORIGINS: v.optional(v.string()),
    RESEND_API_KEY: v.string(),
  },
});
app.use(betterAuth);
app.use(resend);

export default app;
