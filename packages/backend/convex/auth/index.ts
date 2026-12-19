import type { GenericCtx } from "@convex-dev/better-auth";
import { convex } from "@convex-dev/better-auth/plugins";
import { requireActionCtx } from "@convex-dev/better-auth/utils";
import type { BetterAuthOptions } from "better-auth/minimal";
import { betterAuth } from "better-auth/minimal";
import { createAuthMiddleware } from "better-auth/api";
import {
  admin as adminPlugin,
  createAccessControl,
  emailOTP,
  haveIBeenPwned,
  lastLoginMethod,
} from "better-auth/plugins";
import { APIError } from "better-auth/api";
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
  const adminEmails = (env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  const adminInviteCode = env.ADMIN_INVITE_CODE?.trim();
  const accountStatements = {
    user: ["create", "list", "set-role", "ban", "delete", "update", "get"],
    session: ["list", "revoke", "delete"],
  } as const;
  const accountControl = createAccessControl(accountStatements);
  const adminRole = accountControl.newRole({
    user: ["create", "list", "set-role", "ban", "delete", "update", "get"],
    session: ["list", "revoke", "delete"],
  });
  const employeeRole = accountControl.newRole({
    user: ["list"],
  });
  const pendingRole = accountControl.newRole({});

  return {
    baseURL: siteUrl,
    database: authComponent.adapter(ctx),
    hooks: {
      before: createAuthMiddleware(async (context) => {
        const protectedPaths = new Set([
          "/admin/set-role",
          "/admin/ban-user",
          "/admin/unban-user",
          "/admin/remove-user",
          "/admin/revoke-user-sessions",
        ]);
        if (!protectedPaths.has(context.path)) {
          return;
        }

        const targetUserId =
          typeof context.body?.userId === "string"
            ? context.body.userId
            : undefined;
        const currentUserId = context.context.session?.user.id;
        if (
          targetUserId &&
          currentUserId &&
          targetUserId === currentUserId
        ) {
          throw APIError.from("FORBIDDEN", {
            message: "You cannot manage your own account.",
            code: "CANNOT_MANAGE_OWN_ACCOUNT",
          });
        }
      }),
    },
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
    
    trustedOrigins: [siteUrl, ...extraOrigins],
    user: {
      changeEmail: {
        enabled: true,
      },
      deleteUser: {
        enabled: true,
      },
    },
    databaseHooks: {
      session: {
        create: {
          before: async (session, context) => {
            if (!context) {
              return;
            }
            const user = await context.context.internalAdapter.findUserById(
              session.userId,
            );
            if (
              (user as (typeof user & { role?: string | null }) | null)?.role ===
              "pending"
            ) {
              throw APIError.from("FORBIDDEN", {
                message: "Your account is waiting for administrator approval.",
                code: "ACCOUNT_PENDING",
              });
            }
          },
        },
      },
      user: {
        create: {
          after: async (user, context) => {
            if (!context) {
              return;
            }

            const email = user.email.toLowerCase();
            const inviteCode =
              typeof context.body?.inviteCode === "string"
                ? context.body.inviteCode.trim()
                : "";
            const shouldBeAdmin =
              adminEmails.includes(email) ||
              Boolean(adminInviteCode && inviteCode === adminInviteCode);

            if (shouldBeAdmin) {
              await context.context.internalAdapter.updateUser(user.id, {
                role: "admin",
              });
            }
          },
        },
      },
    },
    plugins: [
      emailOTP({
            sendVerificationOnSignUp: true,
        overrideDefaultEmailVerification: true,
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
      adminPlugin({
        defaultRole: "pending",
        adminRoles: ["admin"],
        ac: accountControl,
        roles: {
          admin: adminRole,
          employee: employeeRole,
          pending: pendingRole,
        },
      }),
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
