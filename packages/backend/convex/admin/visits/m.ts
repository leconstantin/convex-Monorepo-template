import { ConvexError, v } from "convex/values";
import { mutation } from "../../_generated/server";
import { authComponent } from "../../auth/comp";

async function requireAdmin(
  ctx: Parameters<typeof authComponent.getAuthUser>[0]
) {
  const user = await authComponent.getAuthUser(ctx);
  if (user?.role !== "admin") {
    throw new ConvexError({
      code: "FORBIDDEN",
      message: "Only administrators can delete visits.",
    });
  }
  return user;
}

export const remove = mutation({
  args: { id: v.id("visitors") },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const visitor = await ctx.db.get("visitors", args.id);
    if (!visitor) {
      throw new Error("Visit not found");
    }
    await ctx.db.delete("visitors", args.id);
    return null;
  },
});
