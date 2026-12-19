"use client";

import { createColumnHelper } from "@tanstack/react-table";
import type { Doc } from "@v1/backend/convex/_generated/dataModel";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { DataTableColumnHeader } from "@workspace/ui/components/data-table/data-table-column-header";
import type { TDataTableFeatures } from "@workspace/ui/components/data-table/data-table-features";
import { VisitActions } from "./actions";

const columnHelper = createColumnHelper<TDataTableFeatures, Doc<"visitors">>();

export const visitColumns = columnHelper.columns([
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
  columnHelper.accessor("fullName", {
    filterFn: "includesString",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Visitor" />
    ),
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
    cell: ({ row }) => row.original.phone || "—",
  }),
  columnHelper.accessor("hostName", {
    header: "Host",
  }),
  columnHelper.accessor("purpose", {
    header: "Purpose",
    cell: ({ row }) => (
      <span className="capitalize">{row.original.purpose}</span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => <VisitActions visit={row.original} />,
  }),
]);
