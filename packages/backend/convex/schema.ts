import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  visitors: defineTable({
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
  })
    .index("by_email", ["email"])
    .index("by_host_name", ["hostName"]),
  roleAppAccess: defineTable({
    role: v.string(),
    apps: v.array(v.union(v.literal("admin"), v.literal("employee"))),
  }).index("by_role", ["role"]),
});
