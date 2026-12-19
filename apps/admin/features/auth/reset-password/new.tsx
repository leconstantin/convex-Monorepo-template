/** biome-ignore-all lint/correctness/noChildrenProp: for now */
"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@workspace/ui/components/button";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { authClient } from "@/lib/auth-client";

const formSchema = z.object({
  password: z
    .string()
    .min(8, "It should be 8 charcter long")
    .max(128, "It should be less that 128 charcters"),
});

export function NewPasswordForm() {
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();
  const form = useForm({
    defaultValues: {
      password: "",
    },
    onSubmit: async ({ value }) => {
      setLoading(true);
      const token = new URLSearchParams(window.location.search).get("token");
      if (!token) {
        toast.add({
          description:
            "This password reset link is invalid. Request a new reset link.",
          title: "Invalid reset link",
          type: "error",
        });
        setLoading(false);
        return;
      }

      try {
        const { error } = await authClient.resetPassword({
          newPassword: value.password,
          token, //
        });

        if (error) {
          toast.add({
            description: error.message || "Unable to reset your password.",
            title: "Password reset failed",
            type: "error",
          });
          return;
        }

        toast.add({
          description: "Your password was reset successfully.",
          title: "Password updated",
          type: "success",
        });
        router.push("/login");
      } catch (error) {
        toast.add({
          description:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
          title: "Password reset failed",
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
        className="mt-4 w-full rounded-xl"
        disabled={isLoading}
        size="xl"
        type="submit"
      >
        {isLoading ? (
          <div className="flex items-center gap-1">
            <Spinner className="size-4" />
            <span>Resetting...</span>
          </div>
        ) : (
          "Continue"
        )}
      </Button>
    </form>
  );
}
