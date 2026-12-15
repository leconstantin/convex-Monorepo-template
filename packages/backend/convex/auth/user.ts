import { query } from "../_generated/server";
import { authComponent } from ".";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => authComponent.getAuthUser(ctx),
});
