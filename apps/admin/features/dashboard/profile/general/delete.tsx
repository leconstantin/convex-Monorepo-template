"use client";
import { useForm } from "@tanstack/react-form";
import { api } from "@v1/backend/convex/_generated/api";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/toast";
import { useMutation } from "convex/react";
import { CopyIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { handleMutationError } from "@/lib/utils";
import type { Tuser } from "@/types";
import { deleteUserFormSchema } from "./schema";

export function DeleteAccount({
  subscriptionUser,
}: {
  subscriptionUser: Tuser;
}) {
  const [open, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const deleteUserDataMutation = useMutation(api.auth.user.deleteUserData);
  const router = useRouter();

  const confirmText = "delete my account";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(confirmText);
      toast.add({
        description: "The confirmation text was copied to your clipboard.",
        title: "Copied",
        type: "success",
      });
    } catch {
      toast.add({
        type: "error",
        description: "Failed to copy to clipboard",
        title: "Copy failed",
      });
    }
  }

  const form = useForm({
    defaultValues: {
      title: "",
    },
    onSubmit: async () => {
      setIsSubmitting(true);

      try {
        if (!subscriptionUser) {
          return;
        }

        await deleteUserDataMutation();
        await authClient.deleteUser();
        toast.add({
          description: "Your account was deleted successfully.",
          title: "Account deleted",
          type: "success",
        });
        setIsOpen(false);
        router.push("/login");
      } catch (error) {
        handleMutationError(error, "Failed to delete account");
      } finally {
        setIsSubmitting(false);
      }
    },
    validators: {
      onSubmit: deleteUserFormSchema,
    },
  });

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Delete account</CardTitle>
        <CardDescription>
          This action is irreversible. All data related to your account will be
          permanently deleted and your subscription will be canceled.
        </CardDescription>
      </CardHeader>

      <CardFooter>
        <Dialog onOpenChange={setIsOpen} open={open}>
          <DialogTrigger
            render={<Button variant="destructive">Delete account</Button>}
          />

          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Delete account</DialogTitle>
            </DialogHeader>
            <p className="text-destructive font-medium">
              Are you sure you want to delete your account?
            </p>

            <div className="text-muted-foreground text-sm">
              <span>Type </span>
              <span className="bg-muted text-foreground inline-flex items-center gap-1 rounded-md px-2 py-0.5 align-middle font-mono text-xs">
                {confirmText}
                <Button
                  className="ml-0.5"
                  onClick={handleCopy}
                  size="icon-xs"
                  type="button"
                  variant={"secondary"}
                >
                  <CopyIcon className="size-3" />
                </Button>
              </span>
              <span> to confirm.</span>
            </div>

            <form
              className="flex flex-col gap-6"
              id="form-delete-account"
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
                        className="text-sm tracking-tight"
                        htmlFor="form-delete-account-input"
                      >
                        Type <strong>delete my account</strong> to confirm:
                      </FieldLabel>
                      <Input
                        aria-invalid={isInvalid}
                        autoComplete="off"
                        id="form-delete-account-input"
                        name={field.name}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="delete my account"
                        value={field.state.value}
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
                name="title"
              />
            </form>
            <DialogFooter showCloseButton>
              <Button
                disabled={isSubmitting}
                form="form-delete-account"
                type="submit"
                variant="destructive"
              >
                {isSubmitting ? "Deleting…" : "Delete account"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
