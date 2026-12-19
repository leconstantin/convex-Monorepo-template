"use client";

import { api } from "@v1/backend/convex/_generated/api";
import type { Doc } from "@v1/backend/convex/_generated/dataModel";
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
import { toast } from "@workspace/ui/components/toast";
import { useMutation } from "convex/react";
import { Eye, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";

export function VisitActions({ visit }: { visit: Doc<"visitors"> }) {
  const removeVisit = useMutation(api.admin.visits.m.remove);
  const [viewOpen, setViewOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (isDeleting) {
      return;
    }
    setIsDeleting(true);
    try {
      await removeVisit({ id: visit._id });
      setDeleteOpen(false);
      toast.add({ title: "Visit deleted", type: "success" });
    } catch (error) {
      toast.add({
        title: "Unable to delete visit",
        description:
          error instanceof Error ? error.message : "Please try again.",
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
          <span className="sr-only">Open visit actions</span>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40">
          <DropdownMenuItem onClick={() => setViewOpen(true)}>
            View
            <Eye className="ml-auto" />
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setDeleteOpen(true)}
            variant="destructive"
          >
            Delete
            <Trash2 className="ml-auto" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog onOpenChange={setViewOpen} open={viewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{visit.fullName}</DialogTitle>
            <DialogDescription>Visitor details</DialogDescription>
          </DialogHeader>
          <dl className="grid gap-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd>{visit.email}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd>{visit.phone || "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Host</dt>
              <dd>{visit.hostName}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Purpose</dt>
              <dd className="capitalize">{visit.purpose}</dd>
            </div>
          </dl>
        </DialogContent>
      </Dialog>

      <Dialog onOpenChange={setDeleteOpen} open={deleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete visit?</DialogTitle>
            <DialogDescription>
              This permanently removes {visit.fullName}&apos;s visit record.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              disabled={isDeleting}
              onClick={() => setDeleteOpen(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              disabled={isDeleting}
              onClick={handleDelete}
              variant="destructive"
            >
              {isDeleting ? "Deleting..." : "Delete visit"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
