"use client";

import { createColumnHelper } from "@tanstack/react-table";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Badge } from "@workspace/ui/components/badge";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { DataTableColumnHeader } from "@workspace/ui/components/data-table/data-table-column-header";
import type { TDataTableFeatures } from "@workspace/ui/components/data-table/data-table-features";
import { format, isValid } from "date-fns";
import { AccountActions } from "./actions";
import type { Account } from "./index";

const columnHelper = createColumnHelper<TDataTableFeatures, Account>();

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "U"
  );
}

function formatRole(role?: string) {
  if (!role || role === "user") {
    return "Employee";
  }
  return role.charAt(0).toUpperCase() + role.slice(1);
}

function formatCreatedAt(createdAt: Account["createdAt"]) {
  if (!createdAt) {
    return "-";
  }
  const date = createdAt instanceof Date ? createdAt : new Date(createdAt);
  if (!isValid(date)) {
    return "-";
  }
  return format(date, "MMM d, yyyy");
}

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.display({
    id: "avatar",
    header: "",
    cell: ({ row }) => (
      <Avatar size="sm">
        <AvatarImage
          alt={row.original.name}
          src={row.original.image ?? undefined}
        />
        <AvatarFallback>{getInitials(row.original.name)}</AvatarFallback>
      </Avatar>
    ),
  }),
  columnHelper.accessor("name", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email address" />
    ),
  }),
  columnHelper.display({
    id: "emailVerified",
    header: "Email status",
    cell: ({ row }) => (
      <Badge variant={row.original.emailVerified ? "active" : "outline"}>
        {row.original.emailVerified ? "Verified" : "Not verified"}
      </Badge>
    ),
  }),
  columnHelper.accessor("createdAt", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created at" />
    ),
    cell: ({ row }) => formatCreatedAt(row.original.createdAt),
  }),
  columnHelper.accessor("role", {
    header: "Role",
    cell: ({ row }) => <p>{formatRole(row.original.role)}</p>,
  }),
  columnHelper.display({
    id: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.banned ? "destructive" : "active"}>
        {row.original.banned ? "Inactive" : "Active"}
      </Badge>
    ),
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => <AccountActions account={row.original} />,
  }),
]);
