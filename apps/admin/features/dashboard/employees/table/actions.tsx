"use client";

import { api } from "@v1/backend/convex/_generated/api";
import type { Id } from "@v1/backend/convex/_generated/dataModel";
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
import { useMutation } from "convex/react";
import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "@workspace/ui/components/toast";

export function EmployeeActions({
  employeeId,
}: {
  employeeId: Id<"employees">;
}) {
  const router = useRouter();
  const removeEmployee = useMutation(api.admin.employees.m.remove);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (isDeleting) {
      return;
    }

    setIsDeleting(true);
    try {
      await removeEmployee({ id: employeeId });
      setIsDeleteOpen(false);
      toast.add({
        description: "The employee was deleted.",
        title: "Employee deleted",
        type: "success",
      });
    } catch (error) {
      toast.add({
        description:
          error instanceof Error ? error.message : "Please try again.",
        title: "Unable to delete employee",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button className="h-8 w-8 p-0" variant="ghost" />}
        >
          <span className="sr-only">Open employee actions</span>
          <MoreHorizontal className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-50">
          <DropdownMenuItem
            onClick={() => router.push(`/employees/${employeeId}` as Route)}
          >
            View
            <Eye className="ml-auto" />
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(`/employees/${employeeId}/edit` as Route)
            }
          >
            Edit
            <Pencil className="ml-auto" />
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setIsDeleteOpen(true)}
            variant="destructive"
          >
            Delete
            <Trash2 className="ml-auto" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog onOpenChange={setIsDeleteOpen} open={isDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete employee?</DialogTitle>
            <DialogDescription>
              This permanently removes the employee record.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              disabled={isDeleting}
              onClick={() => setIsDeleteOpen(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              disabled={isDeleting}
              onClick={handleDelete}
              type="button"
              variant="destructive"
            >
              {isDeleting ? "Deleting..." : "Delete employee"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
