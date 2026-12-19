"use client";
import { useForm } from "@tanstack/react-form";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/toast";
import type { BetterFetchOption } from "better-auth/client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { emailFormSchema } from "./schema";

export function UserEmail({ email }: { email: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      email,
    },
    onSubmit: async ({ value }) => {
      try {
        setIsSubmitting(true);
        await authClient.changeEmail(
          {
            callbackURL: "/",
            newEmail: value.email,
          },
          {
            onError: (ctx) => {
              toast.add({
                description: ctx.error.message,
                title: "Email change failed",
                type: "error",
              });
            },
            onSuccess: () => {
              toast.add({
                description: "Check your inbox for the verification email.",
                title: "Verification email sent",
                type: "success",
              });
            },
          } satisfies BetterFetchOption
        );
      } catch (error) {
        toast.add({
          description:
            error instanceof Error
              ? error.message
              : "Unable to change your email. Please try again.",
          title: "Email change failed",
          type: "error",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    validators: {
      onSubmit: emailFormSchema,
    },
  });

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your email</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="flex flex-col gap-6 lg:gap-10"
          id="email-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <form.Field
            // biome-ignore lint/correctness/noChildrenProp: <explanation
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel
                    className="text-muted-foreground text-xs"
                    htmlFor={field.name}
                  >
                    Email address
                  </FieldLabel>
                  <Input
                    aria-invalid={isInvalid}
                    autoComplete="off"
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="you@domain.com"
                    value={field.state.value}
                  />

                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
            name="email"
          />
        </form>
      </CardContent>
      <CardFooter>
        <form.Subscribe selector={(state) => state.values.email !== email}>
          {(hasChanged) => (
            <Button
              className="wfull"
              disabled={!hasChanged || isSubmitting}
              form="email-form"
              type="submit"
            >
              Save
            </Button>
          )}
        </form.Subscribe>
      </CardFooter>
    </Card>
  );
}
