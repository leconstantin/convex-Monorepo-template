"use client";

import type {
  ColumnDef,
  ColumnFiltersState,
  ColumnVisibilityState,
  RowData,
  SortingState,
} from "@tanstack/react-table";
import { FlexRender, useTable } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import React from "react";
import type { TDataTableFeatures } from "./data-table-features";
import { DataTableFeatures } from "./data-table-features";
import { DataTablePagination } from "./data-table-pagination";
import { DataTableViewOptions } from "./view-options";
import { useFilters } from "@/lib/nuqs-params";

interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<TDataTableFeatures, TData>[];
  data: TData[];
  searchColumn?: string;
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  children,
  searchColumn,
}: DataTableProps<TData> & { children?: React.ReactNode }) {
  const [{ q }] = useFilters();
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useTable({
    columns,
    data,
    enableRowSelection: true,
    features: DataTableFeatures,
    // getRowId: (row) => row.id.toString(),
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    state: {
      columnFilters,
      columnVisibility,
      rowSelection,
      sorting,
    },
  });

  React.useEffect(() => {
    setColumnFilters((currentFilters) => {
      const nextFilters = q.trim() && searchColumn
        ? [{ id: searchColumn, value: q.trim() }]
        : [];
      if (
        currentFilters.length === nextFilters.length &&
        currentFilters.every(
          (filter, index) =>
            filter.id === nextFilters[index]?.id &&
            filter.value === nextFilters[index]?.value
        )
      ) {
        return currentFilters;
      }
      return nextFilters;
    });
  }, [q, searchColumn]);
  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        {children}
        <DataTableViewOptions table={table} />
      </div>
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted/50 sticky top-0 z-10">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead colSpan={header.colSpan} key={header.id}>
                    {header.isPlaceholder ? null : (
                      <FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="**:data-[slot=table-cell]:first:w-8">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  className="relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80"
                  data-state={row.getIsSelected() && "selected"}
                  key={row.id}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  className="h-24 text-center"
                  colSpan={columns.length}
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {table.getPageCount() > 1 && <DataTablePagination table={table} />}
    </>
  );
}
