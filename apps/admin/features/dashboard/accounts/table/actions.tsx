"use client";

import { Button } from "@workspace/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  BanIcon,
  MoreHorizontal,
  RotateCcwIcon,
  Trash2Icon,
  UserCogIcon,
} from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import type { Account } from "./index";

function normalizeAccountRole(
  role?: string
): "pending" | "employee" | "admin" {
  if (role === "admin" || role === "pending") {
    return role;
  }
  return "employee";
}

export function AccountActions({ account }: { account: Account }) {
  const [isBusy, setBusy] = useState(false);
  const [isRoleOpen, setRoleOpen] = useState(false);
  const [isStatusOpen, setStatusOpen] = useState(false);
  const [isRevokeOpen, setRevokeOpen] = useState(false);
  const [isRemoveOpen, setRemoveOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<
    "pending" | "employee" | "admin"
  >(normalizeAccountRole(account.role));
  const { data: currentSession } = authClient.useSession();
  const isSelf = account.id === currentSession?.user.id;
  const roleItems = [
    { label: "Pending", value: "pending" },
    { label: "Employee", value: "employee" },
    { label: "Admin", value: "admin" },
  ] as const;

  async function changeRole(role: "pending" | "employee" | "admin") {
    if (isSelf) {
      return;
    }
    setBusy(true);
    const { error } = await authClient.admin.setRole({
      userId: account.id,
      role: role as "user" | "admin",
    });
    if (error) {
      toast.add({
        description: error.message || "Unable to change role.",
        title: "Role update failed",
        type: "error",
      });
    } else {
      account.role = role;
      window.dispatchEvent(new Event("accounts-changed"));
      toast.add({
        description: `${account.email} is now ${role}.`,
        title: "Role updated",
        type: "success",
      });
      setRoleOpen(false);
    }
    setBusy(false);
  }

  async function toggleBan() {
    if (isSelf) {
      return;
    }
    setBusy(true);
    const result = account.banned
      ? await authClient.admin.unbanUser({ userId: account.id })
      : await authClient.admin.banUser({
          userId: account.id,
          banReason: "Deactivated by an administrator",
        });
    if (result.error) {
      toast.add({
        description: result.error.message || "Unable to update account status.",
        title: "Status update failed",
        type: "error",
      });
    } else {
      account.banned = !account.banned;
      window.dispatchEvent(new Event("accounts-changed"));
      toast.add({
        description: account.banned
          ? `${account.email} was deactivated.`
          : `${account.email} was reactivated.`,
        title: account.banned ? "Account deactivated" : "Account reactivated",
        type: "success",
      });
      setStatusOpen(false);
    }
    setBusy(false);
  }

  async function revokeSessions() {
    if (isSelf) {
      return;
    }
    setBusy(true);
    const { error } = await authClient.admin.revokeUserSessions({
      userId: account.id,
    });
    if (error) {
      toast.add({
        description: error.message || "Unable to revoke sessions.",
        title: "Session revoke failed",
        type: "error",
      });
    } else {
      toast.add({
        description: `All sessions for ${account.email} were revoked.`,
        title: "Sessions revoked",
        type: "success",
      });
      setRevokeOpen(false);
    }
    setBusy(false);
  }

  async function removeUser() {
    if (isSelf) {
      return;
    }
    setBusy(true);
    const { error } = await authClient.admin.removeUser({
      userId: account.id,
    });
    if (error) {
      toast.add({
        description: error.message || "Unable to remove the account.",
        title: "Account remove failed",
        type: "error",
      });
    } else {
      toast.add({
        description: `${account.email} was removed.`,
        title: "Account removed",
        type: "success",
      });
      window.dispatchEvent(new Event("accounts-changed"));
      setRemoveOpen(false);
    }
    setBusy(false);
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              aria-label={`Actions for ${account.email}`}
              className="h-8 w-8 p-0"
              disabled={isBusy}
              variant="ghost"
            />
          }
        >
          <span className="sr-only">Open account actions</span>
          <MoreHorizontal className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-50">
          {isSelf ? (
            <DropdownMenuItem disabled>
              Account protected
              <UserCogIcon className="ml-auto" />
            </DropdownMenuItem>
          ) : (
            <>
              <DropdownMenuItem
                onClick={() => {
                  setSelectedRole(normalizeAccountRole(account.role));
                  setRoleOpen(true);
                }}
              >
                Change role
                <UserCogIcon className="ml-auto" />
              </DropdownMenuItem>
           
              <DropdownMenuItem onClick={() => setRevokeOpen(true)}>
                Revoke all sessions
                <RotateCcwIcon className="ml-auto" />
              </DropdownMenuItem>
                 <DropdownMenuItem
                onClick={() => setStatusOpen(true)}
                variant={account.banned ? "default" : "destructive"}
              >
                {account.banned ? "Reactivate" : "Deactivate"}
                {account.banned ? (
                  <RotateCcwIcon className="ml-auto" />
                ) : (
                  <BanIcon className="ml-auto" />
                )}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setRemoveOpen(true)}
                variant="destructive"
              >
                Remove user
                <Trash2Icon className="ml-auto" />
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog onOpenChange={setRoleOpen} open={isRoleOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change role</DialogTitle>
            <DialogDescription>
              Select the new role for {account.email}.
            </DialogDescription>
          </DialogHeader>
          <Select
            disabled={isBusy}
            items={roleItems}
            onValueChange={(value) => {
              if (value) {
                setSelectedRole(value as "pending" | "employee" | "admin");
              }
            }}
            value={selectedRole}
          >
            <SelectTrigger className="w-full">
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
          <DialogFooter>
            <Button
              onClick={() => setRoleOpen(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              disabled={isBusy}
              onClick={() => void changeRole(selectedRole)}
              type="button"
            >
              {isBusy ? "Changing..." : "Change role"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog onOpenChange={setStatusOpen} open={isStatusOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {account.banned ? "Reactivate account?" : "Deactivate account?"}
            </DialogTitle>
            <DialogDescription>
              {account.banned
                ? `Reactivate ${account.email} and restore account access.`
                : `Deactivate ${account.email} and prevent account access.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setStatusOpen(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              disabled={isBusy}
              onClick={() => void toggleBan()}
              type="button"
              variant={account.banned ? "default" : "destructive"}
            >
              {isBusy
                ? "Updating..."
                : account.banned
                  ? "Reactivate"
                  : "Deactivate"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog onOpenChange={setRevokeOpen} open={isRevokeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Revoke all sessions?</DialogTitle>
            <DialogDescription>
              This signs out every session for {account.email}.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setRevokeOpen(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              disabled={isBusy}
              onClick={() => void revokeSessions()}
              type="button"
              variant="destructive"
            >
              {isBusy ? "Revoking..." : "Revoke sessions"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog onOpenChange={setRemoveOpen} open={isRemoveOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove account?</DialogTitle>
            <DialogDescription>
              This permanently removes {account.email} and its account data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setRemoveOpen(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              disabled={isBusy}
              onClick={() => void removeUser()}
              type="button"
              variant="destructive"
            >
              {isBusy ? "Removing..." : "Remove account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
