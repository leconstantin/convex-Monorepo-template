/** biome-ignore-all lint/correctness/noChildrenProp: <explanation */
"use client";

import { useForm } from "@tanstack/react-form";
import { api } from "@v1/backend/convex/_generated/api";
import type { Doc } from "@v1/backend/convex/_generated/dataModel";
import { Button } from "@workspace/ui/components/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { useMutation } from "convex/react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as z from "zod";
import { toast } from "@/components/ui/toast";

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  jobTitle: z
    .string()
    .trim()
    .min(2, "Job title must be at least 2 characters.")
    .max(100, "Job title must be 100 characters or fewer."),
  department: z
    .string()
    .trim()
    .min(2, "Department must be at least 2 characters.")
    .max(100, "Department must be 100 characters or fewer."),
});

export function EmployeeForm({
  employee,
}: {
  employee?: Doc<"employees">;
} = {}) {
  const createEmployee = useMutation(api.admin.employees.m.create);
  const updateEmployee = useMutation(api.admin.employees.m.update);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const form = useForm({
    defaultValues: {
      name: employee?.name ?? "",
      email: employee?.email ?? "",
      jobTitle: employee?.jobTitle ?? "",
      department: employee?.department ?? "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);
      try {
        if (employee) {
          await updateEmployee({ id: employee._id, ...value });
        } else {
          await createEmployee(value);
        }
        toast.add({
          description: employee
            ? `${value.name}'s details have been updated.`
            : `${value.name} has been added.`,
          title: employee ? "Employee updated" : "Employee added",
          type: "success",
        });
        if (employee) {
          router.push(`/employees/${employee._id}` as Route);
        } else {
          form.reset();
        }
      } catch (error) {
        toast.add({
          description:
            error instanceof Error
              ? error.message
              : employee
                ? "Unable to update this employee. Please try again."
                : "Unable to add this employee. Please try again.",
          title: employee
            ? "Unable to update employee"
            : "Unable to add employee",
          type: "error",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  return (
    <div className="mx-auto w-full sm:max-w-xl">
      <form
        id="employee-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.Field
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Full name</FieldLabel>
                  <Input
                    aria-invalid={isInvalid}
                    autoComplete="name"
                    disabled={isSubmitting}
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Jane Smith"
                    value={field.state.value}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
            name="name"
          />
          <form.Field
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    aria-invalid={isInvalid}
                    autoComplete="email"
                    disabled={isSubmitting}
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="jane.smith@example.com"
                    type="email"
                    value={field.state.value}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
            name="email"
          />
          <form.Field
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Job title</FieldLabel>
                  <Input
                    aria-invalid={isInvalid}
                    disabled={isSubmitting}
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Product Designer"
                    value={field.state.value}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
            name="jobTitle"
          />
          <form.Field
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Department</FieldLabel>
                  <Input
                    aria-invalid={isInvalid}
                    disabled={isSubmitting}
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Design"
                    value={field.state.value}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
            name="department"
          />
        </FieldGroup>
      </form>
      <div className="mt-4 flex w-full items-center gap-4">
        <Button
          className="flex-1"
          disabled={isSubmitting}
          onClick={() => form.reset()}
          type="button"
          variant="outline"
        >
          Reset
        </Button>
        <Button
          className="flex-1"
          disabled={isSubmitting}
          form="employee-form"
          type="submit"
        >
          {isSubmitting
            ? employee
              ? "Saving..."
              : "Adding..."
            : employee
              ? "Save changes"
              : "Add employee"}
        </Button>
      </div>
    </div>
  );
}

export function NewForm() {
  return <EmployeeForm />;
}
