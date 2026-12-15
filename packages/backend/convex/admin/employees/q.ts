import { v } from "convex/values";
import { query } from "../../_generated/server";

const employeeValidator = v.object({
  _id: v.id("employees"),
  _creationTime: v.number(),
  name: v.string(),
  email: v.string(),
  jobTitle: v.string(),
  department: v.string(),
});

export const list = query({
  args: {},
  returns: v.array(employeeValidator),
  handler: async (ctx) =>
    await ctx.db.query("employees").order("desc").collect(),
});

export const employeeStats = query({
  args: {},
  returns: v.object({
    total: v.number(),
    departments: v.number(),
    addedThisMonth: v.number(),
  }),
  handler: async (ctx) => {
    const employees = await ctx.db.query("employees").collect();
    const thisMonth = new Date();
    thisMonth.setDate(1);
    thisMonth.setHours(0, 0, 0, 0);

    return {
      total: employees.length,
      departments: new Set(employees.map((employee) => employee.department))
        .size,
      addedThisMonth: employees.filter(
        (employee) => employee._creationTime >= thisMonth.getTime()
      ).length,
    };
  },
});

export const getById = query({
  args: { id: v.id("employees") },
  returns: v.union(employeeValidator, v.null()),
  handler: async (ctx, args) => await ctx.db.get("employees", args.id),
});
