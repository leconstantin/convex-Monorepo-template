import { ConvexError, v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { authComponent, createAuth } from ".";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => authComponent.getAuthUser(ctx),
});

export const updateAvatar = mutation({
  args: {
    avatar: v.union(v.string(), v.null()),
  },
  handler: async (ctx, args) => {
    const { auth, headers } = await authComponent.getAuth(createAuth, ctx);
    const result = await auth.api.updateUser({
      body: {
        image: args.avatar,
      },
      headers,
    });

    return result;
  },
});

export const updateUserDetails = mutation({
  args: {
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    const { auth, headers } = await authComponent.getAuth(createAuth, ctx);
    const result = await auth.api.updateUser({
      body: {
        name: args.displayName,
      },
      headers,
    });
    return result;
  },
});

export const deleteUserData = mutation({
  args: {},
  handler: async (ctx): Promise<{ status: "started" }> => {
    const user = await authComponent.getAuthUser(ctx);
    if (!user) {
      throw new ConvexError({
        code: "UNAUTHORIZED",
        message: "You must be logged in to delete your account",
      });
    }

    return { status: "started" as const };
  },
});
