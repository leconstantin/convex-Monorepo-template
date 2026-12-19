import { ConvexError, v } from "convex/values";
import type { MutationCtx } from "../_generated/server";
import { mutation, query } from "../_generated/server";
import { authComponent } from "./comp";

type AppName = "admin" | "employee";
type AccountRole = "admin" | "employee" | "pending";

const defaultAccess: Record<AccountRole, AppName[]> = {
  admin: ["admin", "employee"],
  employee: ["employee"],
  pending: [],
};

function normalizeRole(role: unknown): AccountRole {
  if (role === "admin" || role === "pending" || role === "employee") {
    return role;
  }
  if (role === "user") {
    return "employee";
  }
  return "pending";
}

async function requireAdmin(ctx: MutationCtx) {
  const user = await authComponent.getAuthUser(ctx);
  if (!user || normalizeRole(user.role) !== "admin") {
    throw new ConvexError({
      code: "FORBIDDEN",
      message: "Only administrators can change app access.",
    });
  }
  return user;
}

export const getRoleAppAccess = query({
  args: {},
  handler: async (ctx) => {
    const user = await authComponent.getAuthUser(ctx);
    if (!user || normalizeRole(user.role) !== "admin") {
      throw new ConvexError({
        code: "FORBIDDEN",
        message: "Only administrators can view app access.",
      });
    }

    const configured = await ctx.db.query("roleAppAccess").collect();
    const configuredByRole = new Map(
      configured.map((item) => [item.role, item.apps])
    );

    return (["admin", "employee", "pending"] as const).map((role) => ({
      role,
      apps: configuredByRole.get(role) ?? defaultAccess[role],
    }));
  },
});

export const getCurrentAppAccess = query({
  args: {
    app: v.union(v.literal("admin"), v.literal("employee")),
  },
  handler: async (ctx, args) => {
    const user = await authComponent.getAuthUser(ctx);
    if (!user) {
      return false;
    }

    const role = normalizeRole(user.role);
    if (role === "admin" && args.app === "admin") {
      return true;
    }

    const configured = await ctx.db
      .query("roleAppAccess")
      .withIndex("by_role", (q) => q.eq("role", role))
      .unique();
    const apps = configured?.apps ?? defaultAccess[role];
    return apps.includes(args.app);
  },
});

export const updateRoleAppAccess = mutation({
  args: {
    role: v.union(
      v.literal("admin"),
      v.literal("employee"),
      v.literal("pending")
    ),
    apps: v.array(v.union(v.literal("admin"), v.literal("employee"))),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const apps: AppName[] =
      args.role === "admin"
        ? ["admin", ...args.apps.filter((app) => app !== "admin")]
        : args.apps;

    const existing = await ctx.db
      .query("roleAppAccess")
      .withIndex("by_role", (q) => q.eq("role", args.role))
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, { apps });
    } else {
      await ctx.db.insert("roleAppAccess", { role: args.role, apps });
    }
  },
});
