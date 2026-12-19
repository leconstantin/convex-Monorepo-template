import { ConvexError, v } from "convex/values";
import { mutation } from "../../_generated/server";
import { rateLimiter } from "../../lib/rateLimits";

const PHONE_PATTERN = /^[\d+\-() ]+$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export const submit = mutation({
  args: {
    fullName: v.string(),
    email: v.string(),
    phone: v.string(),
    hostName: v.string(),
    purpose: v.union(
      v.literal("meeting"),
      v.literal("interview"),
      v.literal("delivery"),
      v.literal("contractor"),
      v.literal("other")
    ),
    consent: v.boolean(),
  },
  returns: v.id("visitors"),
  handler: async (ctx, args) => {
    const fullName = args.fullName.trim();
    const email = args.email.trim().toLowerCase();
    const phone = args.phone.trim();
    const hostName = args.hostName.trim();

    if (fullName.length < 2 || fullName.length > 100) {
      throw new ConvexError({
        code: "VALIDATION",
        message: "Full name must be between 2 and 100 characters.",
      });
    }
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      throw new ConvexError({
        code: "VALIDATION",
        message: "A valid email address is required.",
      });
    }
    if (phone.length > 30 || (phone.length > 0 && !PHONE_PATTERN.test(phone))) {
      throw new ConvexError({
        code: "VALIDATION",
        message: "Enter a valid phone number.",
      });
    }
    if (hostName.length < 2 || hostName.length > 100) {
      throw new ConvexError({
        code: "VALIDATION",
        message: "Host name must be between 2 and 100 characters.",
      });
    }
    if (!args.consent) {
      throw new ConvexError({
        code: "VALIDATION",
        message: "Consent is required.",
      });
    }

    const emailLimit = await rateLimiter.limit(ctx, "visitorSubmitEmail", {
      key: email,
    });
    if (!emailLimit.ok) {
      throw new ConvexError({
        code: "RATE_LIMITED",
        message: "Too many submissions for this email.",
      });
    }

    const globalLimit = await rateLimiter.limit(ctx, "visitorSubmitGlobal", {
      key: "visitor-submit-global",
    });
    if (!globalLimit.ok) {
      throw new ConvexError({
        code: "RATE_LIMITED",
        message: "Too many submissions. Please try again later.",
      });
    }

    return await ctx.db.insert("visitors", {
      fullName,
      email,
      phone,
      hostName,
      purpose: args.purpose,
      consent: true,
    });
  },
});
