import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const taskValidator = v.object({
  _id: v.id("tasks"),
  _creationTime: v.number(),
  text: v.string(),
  isCompleted: v.boolean(),
});

const MAX_TASKS = 100;

export const list = query({
  args: {},
  returns: v.array(taskValidator),
  handler: async (ctx) => {
    const open = await ctx.db
      .query("tasks")
      .withIndex("by_isCompleted", (q) => q.eq("isCompleted", false))
      .order("desc")
      .take(MAX_TASKS);
    const done = await ctx.db
      .query("tasks")
      .withIndex("by_isCompleted", (q) => q.eq("isCompleted", true))
      .order("desc")
      .take(MAX_TASKS);
    return [...open, ...done];
  },
});

export const create = mutation({
  args: { text: v.string() },
  returns: v.id("tasks"),
  handler: async (ctx, args) => {
    const text = args.text.trim();
    if (text.length === 0) {
      throw new Error("Task text is required");
    }
    if (text.length > 280) {
      throw new Error("Task text must be 280 characters or fewer");
    }
    return await ctx.db.insert("tasks", { text, isCompleted: false });
  },
});

export const toggle = mutation({
  args: { id: v.id("tasks") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const task = await ctx.db.get("tasks", args.id);
    if (!task) {
      throw new Error("Task not found");
    }
    await ctx.db.patch("tasks", args.id, { isCompleted: !task.isCompleted });
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("tasks") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const task = await ctx.db.get("tasks", args.id);
    if (!task) {
      return null;
    }
    await ctx.db.delete("tasks", args.id);
    return null;
  },
});
