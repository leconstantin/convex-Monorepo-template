/** biome-ignore-all lint/correctness/noChildrenProp: for now */
"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@workspace/ui/components/button";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { Spinner } from "@workspace/ui/components/spinner";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useState } from "react";
import { z } from "zod";
import { toast } from "@workspace/ui/components/toast";
import { authClient } from "@/lib/auth-client";

const formSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(1, "Password is required")
    .max(128, "It should be less than 128 characters"),
});

export function PasswordSignInForm({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      const url = new URL(window.location.href);
      if (url.searchParams.get("error") === "access_denied") {
        url.searchParams.delete("error");
        router.replace(
          `${url.pathname}${url.search}${url.hash}` as Route,
          { scroll: false }
        );
      }
      setLoading(true);

      try {
        const { error } = await authClient.signIn.email({
          callbackURL: "/",
          email: value.email,
          password: value.password,
          rememberMe: true,
        });

        if (error) {
          const errorCode =
            typeof error === "object" && error && "code" in error
              ? String(error.code)
              : "";
          const isEmailNotVerified =
            errorCode === "EMAIL_NOT_VERIFIED" ||
            error.message?.toLowerCase().includes("email not verified");

          if (isEmailNotVerified) {
            const { error: resendError } =
              await authClient.emailOtp.sendVerificationOtp({
                email: value.email,
                type: "email-verification",
              });
            toast.add({
              description:
                resendError
                  ? "Enter the verification code, or resend it from the verification page."
                  : "A verification code was sent to your email. Enter it to verify your account.",
              title: "Email verification required",
              type: "warning",
            });
            router.push(
              `/verify-email?email=${encodeURIComponent(value.email)}` as Route
            );
            return;
          }

          toast.add({
            description: error.message || "Invalid username/email or password",
            title: "Sign-in failed",
            type: "error",
          });
          return;
        }

        toast.add({
          description: "You have successfully signed in.",
          title: "Signed in",
          type: "success",
        });
        onSuccess?.();
      } catch (error) {
        toast.add({
          description:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
          title: "Sign-in failed",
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
                Email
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
            <Field className="relative" data-invalid={isInvalid}>
              <div className="flex justify-between">
                <FieldLabel
                  className="sr-only text-[13px]"
                  htmlFor={field.name}
                >
                  Enter your password
                </FieldLabel>
              </div>
              <Input
                autoComplete="current-password"
                className="border-foreground/10 bg-background h-11 rounded-xl border"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Password"
                type="password"
                value={field.state.value}
              />

              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
            </Field>
          );
        }}
        name="password"
      />

      <Button
        className="relative mt-4 w-full rounded-xl"
        disabled={isLoading}
        size="xl"
        type="submit"
      >
        {isLoading ? (
          <div className="flex items-center gap-1">
            <Spinner className="size-4" />
            <span>Signing in...</span>
          </div>
        ) : (
          "Log in"
        )}
      </Button>
    </form>
  );
}
