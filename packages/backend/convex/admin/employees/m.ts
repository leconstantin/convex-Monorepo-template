import { v } from "convex/values";
import { mutation } from "../../_generated/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

function validateEmployeeFields(args: {
  name: string;
  email: string;
  jobTitle: string;
  department: string;
}) {
  const name = args.name.trim();
  const email = args.email.trim().toLowerCase();
  const jobTitle = args.jobTitle.trim();
  const department = args.department.trim();

  if (name.length < 2 || name.length > 100) {
    throw new Error("Name must be between 2 and 100 characters");
  }
  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    throw new Error("A valid email address is required");
  }
  if (jobTitle.length < 2 || jobTitle.length > 100) {
    throw new Error("Job title must be between 2 and 100 characters");
  }
  if (department.length < 2 || department.length > 100) {
    throw new Error("Department must be between 2 and 100 characters");
  }

  return { name, email, jobTitle, department };
}

export const create = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    jobTitle: v.string(),
    department: v.string(),
  },
  returns: v.id("employees"),
  handler: async (ctx, args) => {
    const employee = validateEmployeeFields(args);

    const existingEmployee = await ctx.db
      .query("employees")
      .withIndex("by_email", (q) => q.eq("email", employee.email))
      .first();
    if (existingEmployee) {
      throw new Error("An employee with this email already exists");
    }

    return await ctx.db.insert("employees", employee);
  },
});

export const update = mutation({
  args: {
    id: v.id("employees"),
    name: v.string(),
    email: v.string(),
    jobTitle: v.string(),
    department: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const existingEmployee = await ctx.db.get("employees", args.id);
    if (!existingEmployee) {
      throw new Error("Employee not found");
    }

    const employee = validateEmployeeFields(args);
    const employeeWithEmail = await ctx.db
      .query("employees")
      .withIndex("by_email", (q) => q.eq("email", employee.email))
      .first();
    if (employeeWithEmail && employeeWithEmail._id !== args.id) {
      throw new Error("An employee with this email already exists");
    }

    await ctx.db.patch("employees", args.id, employee);
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("employees") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const employee = await ctx.db.get("employees", args.id);
    if (!employee) {
      throw new Error("Employee not found");
    }

    await ctx.db.delete("employees", args.id);
    return null;
  },
});
