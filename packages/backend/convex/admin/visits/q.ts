import { ConvexError, v } from "convex/values";
import { query } from "../../_generated/server";
import { authComponent } from "../../auth/comp";

const visitorValidator = v.object({
  _id: v.id("visitors"),
  _creationTime: v.number(),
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
});

async function requireAdmin(
  ctx: Parameters<typeof authComponent.getAuthUser>[0]
) {
  const user = await authComponent.getAuthUser(ctx);
  if (user?.role !== "admin") {
    throw new ConvexError({
      code: "FORBIDDEN",
      message: "Only administrators can view or delete visits.",
    });
  }
  return user;
}

export const list = query({
  args: {},
  returns: v.array(visitorValidator),
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await ctx.db.query("visitors").order("desc").collect();
  },
});

export const getById = query({
  args: { id: v.id("visitors") },
  returns: v.union(visitorValidator, v.null()),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    return await ctx.db.get("visitors", args.id);
  },
});
