/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as admin_visits_m from "../admin/visits/m.js";
import type * as admin_visits_q from "../admin/visits/q.js";
import type * as auth_appAccess from "../auth/appAccess.js";
import type * as auth_comp from "../auth/comp.js";
import type * as auth_email from "../auth/email.js";
import type * as auth_index from "../auth/index.js";
import type * as auth_user from "../auth/user.js";
import type * as emails_components_BaseEmail from "../emails/components/BaseEmail.js";
import type * as emails_magicLink from "../emails/magicLink.js";
import type * as emails_resetPassword from "../emails/resetPassword.js";
import type * as emails_verifyEmail from "../emails/verifyEmail.js";
import type * as emails_verifyOTP from "../emails/verifyOTP.js";
import type * as emails_welcomeEmail from "../emails/welcomeEmail.js";
import type * as employee_visits_m from "../employee/visits/m.js";
import type * as employee_visits_q from "../employee/visits/q.js";
import type * as http from "../http.js";
import type * as lib_rateLimits from "../lib/rateLimits.js";
import type * as public_visits_m from "../public/visits/m.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "admin/visits/m": typeof admin_visits_m;
  "admin/visits/q": typeof admin_visits_q;
  "auth/appAccess": typeof auth_appAccess;
  "auth/comp": typeof auth_comp;
  "auth/email": typeof auth_email;
  "auth/index": typeof auth_index;
  "auth/user": typeof auth_user;
  "emails/components/BaseEmail": typeof emails_components_BaseEmail;
  "emails/magicLink": typeof emails_magicLink;
  "emails/resetPassword": typeof emails_resetPassword;
  "emails/verifyEmail": typeof emails_verifyEmail;
  "emails/verifyOTP": typeof emails_verifyOTP;
  "emails/welcomeEmail": typeof emails_welcomeEmail;
  "employee/visits/m": typeof employee_visits_m;
  "employee/visits/q": typeof employee_visits_q;
  http: typeof http;
  "lib/rateLimits": typeof lib_rateLimits;
  "public/visits/m": typeof public_visits_m;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("../betterAuth/_generated/component.js").ComponentApi<"betterAuth">;
  resend: import("@convex-dev/resend/_generated/component.js").ComponentApi<"resend">;
  rateLimiter: import("@convex-dev/rate-limiter/_generated/component.js").ComponentApi<"rateLimiter">;
};
