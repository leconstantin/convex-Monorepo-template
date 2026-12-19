import { ConvexError, v } from "convex/values";
import { mutation } from "../../_generated/server";
import { authComponent } from "../../auth/comp";

async function requireEmployee(
  ctx: Parameters<typeof authComponent.getAuthUser>[0]
) {
  const user = await authComponent.getAuthUser(ctx);
  if (
    !user ||
    (user.role !== "admin" && user.role !== "employee" && user.role !== "user")
  ) {
    throw new ConvexError({
      code: "FORBIDDEN",
      message: "Only employees can update visits.",
    });
  }
  return user;
}

export const update = mutation({
  args: {
    id: v.id("visitors"),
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
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireEmployee(ctx);
    const visitor = await ctx.db.get("visitors", args.id);
    if (!visitor) {
      throw new Error("Visit not found");
    }

    const fullName = args.fullName.trim();
    const email = args.email.trim().toLowerCase();
    const phone = args.phone.trim();
    const hostName = args.hostName.trim();
    if (fullName.length < 2 || fullName.length > 100) {
      throw new Error("Full name must be between 2 and 100 characters");
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) {
      throw new Error("A valid email address is required");
    }
    if (hostName.length < 2 || hostName.length > 100) {
      throw new Error("Host name must be between 2 and 100 characters");
    }

    await ctx.db.patch("visitors", args.id, {
      fullName,
      email,
      phone,
      hostName,
      purpose: args.purpose,
    });
    return null;
  },
});
