/** biome-ignore-all lint/correctness/noChildrenProp: <explanation> */
"use client";

import { useForm } from "@tanstack/react-form";
import { api } from "@v1/backend/convex/_generated/api";
import type { Doc } from "@v1/backend/convex/_generated/dataModel";
import { Button } from "@workspace/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field";
import { SeraInput } from "@workspace/ui/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select-sera";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet";
import { toast } from "@workspace/ui/components/toast";
import { useMutation } from "convex/react";
import { Eye, MoreHorizontal, Pencil } from "lucide-react";
import { useState } from "react";
import * as z from "zod";

const phonePattern = /^[\d+\-() ]+$/u;
const editVisitSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  phone: z
    .string()
    .max(30, "Phone must be 30 characters or fewer.")
    .refine((value) => value.trim() === "" || phonePattern.test(value), {
      message: "Phone can only contain digits, spaces, and + - ( ).",
    }),
  hostName: z
    .string()
    .trim()
    .min(2, "Host name must be at least 2 characters.")
    .max(100, "Host name must be 100 characters or fewer."),
  purpose: z.enum(["meeting", "interview", "delivery", "contractor", "other"]),
});

const purposes = [
  "meeting",
  "interview",
  "delivery",
  "contractor",
  "other",
] as const;

export function VisitActions({ visit }: { visit: Doc<"visitors"> }) {
  const updateVisit = useMutation(api.employee.visits.m.update);
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm({
    defaultValues: {
      fullName: visit.fullName,
      email: visit.email,
      phone: visit.phone,
      hostName: visit.hostName,
      purpose: visit.purpose,
    },
    validators: { onSubmit: editVisitSchema },
    onSubmit: async ({ value }) => {
      if (isSaving) {
        return;
      }
      setIsSaving(true);
      try {
        await updateVisit({
          id: visit._id,
          ...value,
        });
        setEditOpen(false);
        toast.add({ title: "Visit updated", type: "success" });
      } catch (error) {
        toast.add({
          title: "Unable to update visit",
          description:
            error instanceof Error ? error.message : "Please try again.",
          type: "error",
        });
      } finally {
        setIsSaving(false);
      }
    },
  });

  function openEdit() {
    form.reset({
      fullName: visit.fullName,
      email: visit.email,
      phone: visit.phone,
      hostName: visit.hostName,
      purpose: visit.purpose,
    });
    setEditOpen(true);
  }

  function textField(
    name: "fullName" | "email" | "phone" | "hostName",
    label: string,
    placeholder: string,
    options?: { autoComplete?: string; type?: string }
  ) {
    return (
      <form.Field
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel
                className="text-muted-foreground"
                htmlFor={field.name}
              >
                {label}
              </FieldLabel>
              <SeraInput
                aria-invalid={isInvalid}
                autoComplete={options?.autoComplete}
                disabled={isSaving}
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                placeholder={placeholder}
                type={options?.type ?? "text"}
                value={field.state.value}
              />
              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
            </Field>
          );
        }}
        name={name}
      />
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button className="h-8 w-8 p-0" variant="ghost" />}
        >
          <span className="sr-only">Open visit actions</span>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40">
          <DropdownMenuItem onClick={() => setViewOpen(true)}>
            View
            <Eye className="ml-auto" />
          </DropdownMenuItem>
          <DropdownMenuItem onClick={openEdit}>
            Edit
            <Pencil className="ml-auto" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog onOpenChange={setViewOpen} open={viewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{visit.fullName}</DialogTitle>
            <DialogDescription>Visitor details</DialogDescription>
          </DialogHeader>
          <dl className="grid gap-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd>{visit.email}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd>{visit.phone || "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Host</dt>
              <dd>{visit.hostName}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Purpose</dt>
              <dd className="capitalize">{visit.purpose}</dd>
            </div>
          </dl>
        </DialogContent>
      </Dialog>

      <Sheet onOpenChange={setEditOpen} open={editOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit visit</SheetTitle>
            <SheetDescription>
              Update the visitor and host details.
            </SheetDescription>
          </SheetHeader>
          <form
            id="edit-visit-form"
            onSubmit={(event) => {
              event.preventDefault();
              form.handleSubmit();
            }}
          >
            <FieldGroup className="px-4">
              {textField("fullName", "Visitor name", "Ex: John Doe", {
                autoComplete: "name",
              })}
              {textField("email", "Email", "mail@example.com", {
                autoComplete: "email",
                type: "email",
              })}
              {textField("phone", "Phone", "+250 7...", {
                autoComplete: "tel",
              })}
              {textField("hostName", "Host", "Ex: Employee", {
                autoComplete: "name",
              })}
              <form.Field
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel
                        className="text-muted-foreground"
                        htmlFor={field.name}
                      >
                        Purpose
                      </FieldLabel>
                      <Select
                        items={purposes.map((purpose) => ({
                          value: purpose,
                          label:
                            purpose.charAt(0).toUpperCase() + purpose.slice(1),
                        }))}
                        onValueChange={(value) => {
                          if (
                            value === "meeting" ||
                            value === "interview" ||
                            value === "delivery" ||
                            value === "contractor" ||
                            value === "other"
                          ) {
                            field.handleChange(value);
                          }
                        }}
                        value={field.state.value}
                      >
                        <SelectTrigger
                          aria-invalid={isInvalid}
                          disabled={isSaving}
                          id={field.name}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {purposes.map((purpose) => (
                            <SelectItem key={purpose} value={purpose}>
                              {purpose.charAt(0).toUpperCase() +
                                purpose.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {isInvalid ? (
                        <FieldError errors={field.state.meta.errors} />
                      ) : null}
                    </Field>
                  );
                }}
                name="purpose"
              />
            </FieldGroup>
          </form>
          <SheetFooter>
            <Button
              disabled={isSaving}
              onClick={() => setEditOpen(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button disabled={isSaving} form="edit-visit-form" type="submit">
              {isSaving ? "Saving..." : "Save changes"}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
