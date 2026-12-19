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
  email: z.email(),
});

export function RequestResetPassword() {
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      email: "",
    },
    onSubmit: async ({ value }) => {
      setLoading(true);

      try {
        const { error } = await authClient.requestPasswordReset({
          email: value.email,
          redirectTo: "/reset-password",
        });

        if (error) {
          toast.add({
            description: error.message || "Unable to request a password reset.",
            title: "Password reset request failed",
            type: "error",
          });
          return;
        }

        toast.add({
          description: "Password reset instructions were sent to your email.",
          title: "Reset email sent",
          type: "success",
        });
        router.push(`/reset-password/request/email?email=${value.email}`);
      } catch (error) {
        toast.add({
          description:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
          title: "Password reset request failed",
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

      <Button
        className="mt-4 w-full rounded-xl"
        disabled={isLoading}
        size="xl"
        type="submit"
      >
        {isLoading ? (
          <div className="flex items-center gap-1">
            <Spinner className="size-4" />
            <span>Sending...</span>
          </div>
        ) : (
          "Send reset instructions"
        )}
      </Button>
    </form>
  );
}
