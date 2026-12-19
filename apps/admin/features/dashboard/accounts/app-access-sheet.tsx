"use client";

import { api } from "@v1/backend/convex/_generated/api";
import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet";
import { toast } from "@workspace/ui/components/toast";
import { useMutation, useQuery } from "convex/react";
import { ShieldCheckIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

type AppName = "admin" | "employee";
type AccountRole = "admin" | "employee" | "pending";

export function AppAccessSheet() {
  const [open, setOpen] = useState(false);
  const [access, setAccess] = useState<Record<AccountRole, AppName[]>>({
    admin: ["admin", "employee"],
    employee: ["employee"],
    pending: [],
  });
  const { data: session } = authClient.useSession();
  const roleAccess = useQuery(api.auth.appAccess.getRoleAppAccess);
  const updateAccess = useMutation(api.auth.appAccess.updateRoleAppAccess);
  const [isBusy, setBusy] = useState(false);

  useEffect(() => {
    if (roleAccess) {
      setAccess(
        Object.fromEntries(
          roleAccess.map((item) => [item.role, item.apps])
        ) as Record<AccountRole, AppName[]>
      );
    }
  }, [roleAccess]);

  if (session?.user.role !== "admin") {
    return null;
  }

  function setAppAccess(role: AccountRole, app: AppName, checked: boolean) {
    setAccess((current) => {
      const apps = new Set<AppName>(current[role]);
      if (role === "admin" && app === "admin") {
        apps.add("admin");
      } else if (checked) {
        apps.add(app);
      } else {
        apps.delete(app);
      }
      return { ...current, [role]: [...apps] };
    });
  }

  async function saveAccess() {
    setBusy(true);
    try {
      for (const role of ["admin", "employee", "pending"] as const) {
        await updateAccess({
          role,
          apps:
            role === "admin"
              ? ["admin", ...access[role].filter((app) => app !== "admin")]
              : access[role],
        });
      }
      toast.add({
        description: "Role app access was updated.",
        title: "Access updated",
        type: "success",
      });
      setOpen(false);
    } catch (error) {
      toast.add({
        description:
          error instanceof Error
            ? error.message
            : "Unable to update role app access.",
        title: "Access update failed",
        type: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  const roleLabels: Record<AccountRole, string> = {
    admin: "Admin",
    employee: "Employee",
    pending: "Pending",
  };

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        render={
          <Button variant="secondary">
            <ShieldCheckIcon />
            Update access
          </Button>
        }
      />
      <SheetContent className="sm:max-w-md" side="right">
        <SheetHeader>
          <SheetTitle>App access</SheetTitle>
          <SheetDescription>
            Choose which applications each role can access.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-6 px-4">
          {(["admin", "employee", "pending"] as const).map((role) => (
            <div className="grid gap-3" key={role}>
              <h3 className="font-medium">{roleLabels[role]} role</h3>
              <div className="grid gap-3">
                <label className="flex items-center gap-2">
                  <Checkbox
                    checked={access[role].includes("admin")}
                    disabled={isBusy || role === "admin"}
                    onCheckedChange={(checked) =>
                      setAppAccess(role, "admin", checked === true)
                    }
                  />
                  <span>Admin app</span>
                </label>
                <label className="flex items-center gap-2">
                  <Checkbox
                    checked={access[role].includes("employee")}
                    disabled={isBusy}
                    onCheckedChange={(checked) =>
                      setAppAccess(role, "employee", checked === true)
                    }
                  />
                  <span>Employee app</span>
                </label>
                <label className="flex items-center gap-2">
                  <Checkbox
                    checked={access[role].length === 0}
                    disabled={isBusy || role === "admin"}
                    onCheckedChange={(checked) => {
                      if (checked === true) {
                        setAccess((current) => ({
                          ...current,
                          [role]: [],
                        }));
                      }
                    }}
                  />
                  <span>None</span>
                </label>
              </div>
            </div>
          ))}
        </div>
        <SheetFooter>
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
            onClick={() => void saveAccess()}
            type="button"
          >
            {isBusy ? "Updating..." : "Update access"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
