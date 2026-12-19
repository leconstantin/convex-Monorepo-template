"use client";

import { Button } from "@workspace/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { toast } from "@workspace/ui/components/toast";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

type AccountRole = "pending" | "employee" | "admin";
const roleItems = [
  { label: "Pending", value: "pending" },
  { label: "Employee", value: "employee" },
  { label: "Admin", value: "admin" },
] as const;

export function CreateAccountDialog() {
  const [open, setOpen] = useState(false);
  const [isBusy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AccountRole>("employee");
  const [errors, setErrors] = useState<
    Partial<Record<"name" | "email" | "password", string>>
  >({});
  const { data: session } = authClient.useSession();

  if (session?.user.role !== "admin") {
    return null;
  }

  function resetForm() {
    setName("");
    setEmail("");
    setPassword("");
    setRole("employee");
    setErrors({});
  }

  function validate() {
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    } else if (password.length > 128) {
      nextErrors.password = "Password must be 128 characters or fewer.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function createAccount() {
    if (!validate()) {
      return;
    }

    setBusy(true);
    const { error } = await authClient.admin.createUser({
      email: email.trim().toLowerCase(),
      name: name.trim(),
      password,
      ...(role === "pending" ? {} : { role: role as "user" | "admin" }),
    });

    if (error) {
      toast.add({
        description: error.message || "Unable to create the account.",
        title: "Account creation failed",
        type: "error",
      });
    } else {
      toast.add({
        description: `${email.trim()} was created as ${role}.`,
        title: "Account created",
        type: "success",
      });
      resetForm();
      setOpen(false);
      window.dispatchEvent(new Event("accounts-changed"));
    }
    setBusy(false);
  }

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) {
          resetForm();
        }
      }}
      open={open}
    >
      <DialogTrigger
        render={
          <Button>
            <PlusIcon />
            New
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create account</DialogTitle>
          <DialogDescription>
            Add a user and set their access role.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <Field data-invalid={Boolean(errors.name)}>
            <FieldLabel htmlFor="create-account-name">Full name</FieldLabel>
            <Input
              aria-invalid={Boolean(errors.name)}
              autoComplete="name"
              disabled={isBusy}
              id="create-account-name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Jane Smith"
              value={name}
            />
            {errors.name ? (
              <FieldError errors={[{ message: errors.name }]} />
            ) : null}
          </Field>

          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel htmlFor="create-account-email">Email</FieldLabel>
            <Input
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              disabled={isBusy}
              id="create-account-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="jane.smith@example.com"
              type="email"
              value={email}
            />
            {errors.email ? (
              <FieldError errors={[{ message: errors.email }]} />
            ) : null}
          </Field>

          <Field data-invalid={Boolean(errors.password)}>
            <FieldLabel htmlFor="create-account-password">Password</FieldLabel>
            <Input
              aria-invalid={Boolean(errors.password)}
              autoComplete="new-password"
              disabled={isBusy}
              id="create-account-password"
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              value={password}
            />
            {errors.password ? (
              <FieldError errors={[{ message: errors.password }]} />
            ) : null}
          </Field>

          <Field>
            <FieldLabel htmlFor="create-account-role">Role</FieldLabel>
            <Select
              disabled={isBusy}
              items={roleItems}
              onValueChange={(value) => {
                if (value) {
                  setRole(value as AccountRole);
                }
              }}
              value={role}
            >
              <SelectTrigger className="w-full" id="create-account-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roleItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <DialogFooter>
          <Button
            disabled={isBusy}
            onClick={() => setOpen(false)}
            type="button"
            variant="outline"
          >
            Cancel
          </Button>
          <Button
            disabled={isBusy}
            onClick={() => void createAccount()}
            type="button"
          >
            {isBusy ? "Creating..." : "Create account"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
