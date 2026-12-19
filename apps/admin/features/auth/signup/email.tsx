/** biome-ignore-all lint/correctness/noChildrenProp: for now */
"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@workspace/ui/components/button";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@workspace/ui/components/input-group";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/toast";
import { isPasswordCompromised } from "better-auth/plugins/haveibeenpwned";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { authClient } from "@/lib/auth-client";

const formSchema = z.object({
  email: z.email(),
  name: z.string().min(2, "Name is required"),
  inviteCode: z.string(),
  password: z
    .string()
    .min(8, "It should be 8 characters long")
    .max(128, "It should be less than 128 characters"),
});

export function EmailSignUp() {
  const [isLoading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const form = useForm({
    defaultValues: {
      email: "",
      name: "",
      password: "",
      inviteCode: "",
    },
    onSubmit: async ({ value }) => {
      setLoading(true);

      try {
        const compromised = await isPasswordCompromised(value.password);
        if (compromised) {
          toast.add({
            description:
              "Please choose a password that has not been compromised",
            title: "Choose a safer password",
            type: "error",
          });
          return;
        }

        // Username is available, proceed with signup
        const { error } = await authClient.signUp.email({
          callbackURL: "/login",
          email: value.email,
          name: value.name,
          password: value.password,
          inviteCode: value.inviteCode?.trim() || undefined,
        } as Parameters<typeof authClient.signUp.email>[0] & {
          inviteCode?: string;
        });

        if (error) {
          toast.add({
            description: error.message || "Unable to create your account.",
            title: "Unable to create account",
            type: "error",
          });
          return;
        }

        toast.add({
          description: "You have successfully signed up.",
          title: "Account created",
          type: "success",
        });

        router.push(
          `/verify-email?email=${encodeURIComponent(value.email)}` as Route
        );
      } catch (error) {
        toast.add({
          description:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
          title: "Sign-up failed",
          type: "error",
        });
      } finally {
        setLoading(false);
      }
    },
    validators: {
      onSubmit: formSchema,
    },
  });

  return (
    <form
      className="flex w-full flex-col gap-1"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className="relative" data-invalid={isInvalid}>
              <FieldLabel className="sr-only" htmlFor={field.name}>
                Enter your name
              </FieldLabel>
              <Input
                aria-invalid={isInvalid}
                className="border-foreground/10 bg-background h-11 rounded-xl border"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="name"
                value={field.state.value}
              />

              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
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
            <Field className="relative mt-2" data-invalid={isInvalid}>
              <FieldLabel className="sr-only" htmlFor={field.name}>
                Enter your email
              </FieldLabel>
              <Input
                aria-invalid={isInvalid}
                autoComplete="email"
                className="border-foreground/10 bg-background h-11 rounded-xl border"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="name@email.com"
                value={field.state.value}
              />

              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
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
            <Field className="relative" data-invalid={isInvalid}>
              <FieldLabel className="sr-only text-[13px]" htmlFor={field.name}>
                Enter your password
              </FieldLabel>
              <InputGroup className="border-foreground/10 bg-background h-11 rounded-xl border">
                <InputGroupInput
                  autoComplete="current-password"
                  id={field.name}
                  name={field.name}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Password"
                  type={showPassword ? "text" : "password"}
                  value={field.state.value}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? (
                      <EyeIcon className="size-4" />
                    ) : (
                      <EyeOffIcon className="size-4" />
                    )}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
            </Field>
          );
        }}
        name="password"
      />
      <form.Field
        children={(field) => (
          <Field className="relative mt-2">
            <FieldLabel className="sr-only" htmlFor={field.name}>
              Enter your admin invitation code
            </FieldLabel>
            <Input
              autoComplete="off"
              className="border-foreground/10 bg-background h-11 rounded-xl border"
              id={field.name}
              name={field.name}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="Admin invitation code (optional)"
              value={field.state.value}
            />
          </Field>
        )}
        name="inviteCode"
      />

      <Button
        className="mt-4 w-full rounded-xl"
        disabled={isLoading}
        size="xl"
        type="submit"
      >
        {isLoading ? (
          <div className="flex items-center gap-1">
            <Spinner className="size-4" />
            <span>Signing up...</span>
          </div>
        ) : (
          "Continue"
        )}
      </Button>
    </form>
  );
}
