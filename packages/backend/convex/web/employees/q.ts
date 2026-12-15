import { v } from "convex/values";
import { query } from "../../_generated/server";

const publicEmployeeValidator = v.object({
  _id: v.id("employees"),
  name: v.string(),
  jobTitle: v.string(),
  department: v.string(),
});

export const list = query({
  args: {},
  returns: v.array(publicEmployeeValidator),
  handler: async (ctx) => {
    const employees = await ctx.db.query("employees").order("desc").collect();
    return employees.map(({ _id, name, jobTitle, department }) => ({
      _id,
      name,
      jobTitle,
      department,
    }));
  },
});
