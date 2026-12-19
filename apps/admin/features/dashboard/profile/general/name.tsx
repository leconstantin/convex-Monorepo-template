/** biome-ignore-all lint/correctness/noChildrenProp: <explanatio */
"use client";

import { useForm } from "@tanstack/react-form";
import { api } from "@v1/backend/convex/_generated/api";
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
import { useMutation } from "convex/react";
import { useState } from "react";
import { userProfileformSchema } from "./schema";

export function UserProfile({ displayName }: { displayName: string }) {
  const updateUserDetails = useMutation(api.auth.user.updateUserDetails);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      displayName,
    },
    onSubmit: async ({ value }) => {
      try {
        setIsSubmitting(true);
        await updateUserDetails({ displayName: value.displayName });
        toast.add({
          description: "Your name was updated successfully.",
          title: "Name updated",
          type: "success",
        });
      } catch (error) {
        toast.add({
          type: "error",
          title: "Name update failed",
          description:
            error instanceof Error
              ? error.message
              : "Failed to update your name.",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    validators: {
      onSubmit: userProfileformSchema,
    },
  });

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your name</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          id="form-user-profile"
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
                <Field data-invalid={isInvalid}>
                  <FieldLabel
                    className="text-muted-foreground text-xs"
                    htmlFor={field.name}
                  >
                    Display name
                  </FieldLabel>

                  <Input
                    aria-invalid={isInvalid}
                    autoComplete="off"
                    className="text-sm"
                    disabled={isSubmitting}
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    value={field.state.value}
                  />

                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
            name="displayName"
          />
        </form>
      </CardContent>
      <CardFooter>
        <form.Subscribe
          selector={(state) => state.values.displayName !== displayName}
        >
          {(hasChanged) => (
            <Button
              disabled={!hasChanged || isSubmitting}
              form="form-user-profile"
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
