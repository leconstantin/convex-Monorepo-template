"use client";

import { createColumnHelper } from "@tanstack/react-table";
import type { Doc } from "@v1/backend/convex/_generated/dataModel";
import { Checkbox } from "@workspace/ui/components/checkbox";
import Link from "next/link";
import { DataTableColumnHeader } from "@/components/ui/data-table/data-table-column-header";
import type { TDataTableFeatures } from "@/components/ui/data-table/data-table-features";
import { EmployeeActions } from "./actions";

const columnHelper = createColumnHelper<TDataTableFeatures, Doc<"employees">>();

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
  columnHelper.accessor("name", {
    filterFn: "includesString",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;

      return (
        <Link
          className="border-link w-fit cursor-pointer truncate border-b border-dashed transition duration-300 ease-in-out group-hover:border-blue-500 hover:border-blue-500"
          href={`/employees/${row.original._id}`}
        >
          {name}
        </Link>
      );
    },
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  }),
  columnHelper.accessor("jobTitle", {
    header: "Job title",
  }),
  columnHelper.accessor("department", {
    header: "Department",
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => <EmployeeActions employeeId={row.original._id} />,
  }),
]);
