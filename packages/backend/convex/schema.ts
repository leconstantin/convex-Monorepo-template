import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  employees: defineTable({
    name: v.string(),
    email: v.string(),
    jobTitle: v.string(),
    department: v.string(),
  }).index("by_email", ["email"]),
  roleAppAccess: defineTable({
    role: v.string(),
    apps: v.array(v.union(v.literal("admin"), v.literal("employee"))),
  }).index("by_role", ["role"]),
});
