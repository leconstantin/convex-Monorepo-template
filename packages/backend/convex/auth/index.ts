import type { GenericCtx } from "@convex-dev/better-auth";
import { convex } from "@convex-dev/better-auth/plugins";
import { requireActionCtx } from "@convex-dev/better-auth/utils";
import type { BetterAuthOptions } from "better-auth/minimal";
import { betterAuth } from "better-auth/minimal";
import { emailOTP, haveIBeenPwned, lastLoginMethod } from "better-auth/plugins";
import type { DataModel } from "../_generated/dataModel";
import { env } from "../_generated/server";
import authConfig from "../auth.config";
import { authComponent } from "./comp";
import { resend, sendEmailVerification, sendOTPVerification } from "./email";

export { authComponent } from "./comp";

const siteUrl = env.SITE_URL;
const extraOrigins = (env.TRUSTED_ORIGINS ?? "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);
// The component client has methods needed for integrating Convex with Better Auth,
// as well as helper methods for general use.
export const createAuthOptions = (ctx: GenericCtx<DataModel>) => {
  return {
    baseURL: siteUrl,
    database: authComponent.adapter(ctx),
    emailAndPassword: {
      enabled: true,
      onExistingUserSignUp: async ({ user }) => {
        await resend.sendEmail(requireActionCtx(ctx), {
          from: "Template <info@mail.rathon.agency>",
          subject: "[Template] Sudo email verification code",
          text: "Someone tried to create an account using your email address. If this was you, try signing in instead. If not, you can safely ignore this email.",
          to: user.email,
        });
      },
      requireEmailVerification: true,
      sendResetPassword: async ({ user, url }) => {
        await resend.sendEmail(requireActionCtx(ctx), {
          from: "Template <info@mail.rathon.agency>",
          subject: "Reset your password",
          text: `Click the link to reset your password: ${url}`,
          to: user.email,
        });
      },
    },
    emailVerification: {
      // sendOnSignIn: true,
      sendOnSignUp: true,
      sendVerificationEmail: async ({ user, url }) => {
        await sendEmailVerification(requireActionCtx(ctx), {
          to: user.email,
          url,
        });
      },
    },
    trustedOrigins: [siteUrl, ...extraOrigins],
    user: {
      changeEmail: {
        enabled: true,
      },
      deleteUser: {
        enabled: true,
      },
    },
    plugins: [
      emailOTP({
        async sendVerificationOTP({ email, otp }) {
          await sendOTPVerification(requireActionCtx(ctx), {
            code: otp,
            to: email,
          });
        },
      }),
      convex({ authConfig }),
      lastLoginMethod(),
      haveIBeenPwned(),
    ],
    rateLimit: {
      enabled: true,
      max: 100, // max requests in the window
      window: 60, // time window in seconds
    },
  } satisfies BetterAuthOptions;
};
export const createAuth = (ctx: GenericCtx<DataModel>) =>
  betterAuth(createAuthOptions(ctx));
