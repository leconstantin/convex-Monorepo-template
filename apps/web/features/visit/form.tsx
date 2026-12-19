/** biome-ignore-all lint/correctness/noChildrenProp: tanstack form field API */
"use client";

import { useForm } from "@tanstack/react-form";
import { api } from "@v1/backend/convex/_generated/api";
import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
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
import { cn } from "cn";
import { useMutation } from "convex/react";
import { HandshakeIcon } from "lucide-react";
import { useRef, useState } from "react";
import * as z from "zod";
import { firstName, publicFormError } from "./utils";

const phonePattern = /^[\d+\-() ]+$/u;

const purposes = [
  { value: "meeting", label: "Meeting" },
  { value: "interview", label: "Interview" },
  { value: "delivery", label: "Delivery" },
  { value: "contractor", label: "Contractor" },
  { value: "other", label: "Other" },
] as const;

const formSchema = z.object({
  consent: z.boolean().refine((value) => value, {
    message: "Consent is required.",
  }),
  email: z
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name must be 100 characters or fewer."),
  hostName: z
    .string()
    .trim()
    .min(2, "Tell us who you are visiting.")
    .max(100, "Host name must be 100 characters or fewer."),
  phone: z
    .string()
    .max(30, "Phone must be 30 characters or fewer.")
    .refine((value) => value.trim() === "" || phonePattern.test(value), {
      message: "Phone can only contain digits, spaces, and + - ( ).",
    }),
  purpose: z.enum(["meeting", "interview", "delivery", "contractor", "other"], {
    message: "Choose a purpose.",
  }),
});

export function VisitForm() {
  const submitVisit = useMutation(api.public.visits.m.submit);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneName, setDoneName] = useState<string | null>(null);
  const lock = useRef(false);

  const form = useForm({
    defaultValues: {
      consent: false,
      email: "",
      fullName: "",
      hostName: "",
      phone: "",
      purpose: "" as
        | ""
        | "contractor"
        | "delivery"
        | "interview"
        | "meeting"
        | "other",
    },
    onSubmit: async ({ value }) => {
      if (lock.current === true) {
        return;
      }
      lock.current = true;
      setIsSubmitting(true);
      setError(null);
      try {
        if (value.purpose === "") {
          setError("Choose a purpose.");
          return;
        }
        await submitVisit({
          consent: value.consent,
          email: value.email,
          fullName: value.fullName,
          hostName: value.hostName,
          phone: value.phone,
          purpose: value.purpose,
        });
        setDoneName(firstName(value.fullName));
      } catch (submitError) {
        setError(publicFormError(submitError));
      } finally {
        lock.current = false;
        setIsSubmitting(false);
      }
    },
    validators: { onSubmit: formSchema },
  });

  function textField(
    name: "email" | "fullName" | "hostName" | "phone",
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
              <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
              <SeraInput
                aria-invalid={isInvalid}
                autoComplete={options?.autoComplete}
                className="placeholder:text-muted-foreground/50 min-h-10"
                disabled={isSubmitting}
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

  if (doneName) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
        <HandshakeIcon className="size-20" />
        <p className="text-lg font-medium">Thanks, {doneName}.</p>
        <p className="text-muted-foreground">
          Reception will confirm your visit. You'll receive an email once it's
          approved.
        </p>
        <Button
          className="rounded-none"
          onClick={() => setDoneName(null)}
          size="lg"
        >
          Add another
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-5xl items-center justify-center">
      <form
        className="bg-background relative z-2 flex w-full flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          {textField("fullName", "Your name", "Ex: John Doe", {
            autoComplete: "name",
          })}
          {textField("email", "Email", "mail@example.com", {
            autoComplete: "email",
            type: "email",
          })}
          {textField("phone", "Phone", "+250 7...", {
            autoComplete: "tel",
          })}
          {textField("hostName", "Who are you visiting?", "EX. Employee")}
          <form.Field
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Purpose of visit</FieldLabel>
                  <Select
                    items={purposes}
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
                    value={field.state.value || null}
                  >
                    <SelectTrigger
                      aria-invalid={isInvalid}
                      className="min-h-10"
                      id={field.name}
                    >
                      <SelectValue
                        className={cn(
                          field.state.value === "" && "text-muted-foreground/50"
                        )}
                        placeholder="Select a purpose"
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {purposes.map(({ value, label }) => (
                        <SelectItem key={value} value={value}>
                          {label}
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
          <form.Field
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field
                  className="flex-col items-start"
                  data-invalid={isInvalid}
                  orientation="horizontal"
                >
                  <div className="flex items-center gap-2">
                    <Checkbox
                      aria-invalid={isInvalid}
                      checked={field.state.value}
                      className="size-6 rounded-none"
                      id={field.name}
                      onCheckedChange={(checked) =>
                        field.handleChange(checked === true)
                      }
                    />
                    <FieldLabel
                      className="cursor-pointer font-normal"
                      htmlFor={field.name}
                    >
                      I agree that my details are collected for visitor security
                      and deleted automatically after 30 days.
                    </FieldLabel>
                  </div>
                  {isInvalid ? (
                    <FieldError errors={field.state.meta.errors} />
                  ) : null}
                </Field>
              );
            }}
            name="consent"
          />
        </FieldGroup>
        {error ? (
          <p className="text-destructive text-sm" role="alert">
            {error}
          </p>
        ) : null}
        <Button
          className="w-full rounded-none"
          disabled={isSubmitting}
          size="xl"
          type="submit"
        >
          {isSubmitting ? "Sending..." : "Submit"}
        </Button>
      </form>
    </div>
  );
}
