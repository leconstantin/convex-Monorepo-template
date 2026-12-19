"use client";

import { api } from "@v1/backend/convex/_generated/api";
import { DataTable } from "@workspace/ui/components/data-table";
import { Spinner } from "@workspace/ui/components/spinner";
import { useQuery } from "convex-helpers/react/cache/hooks";
import { SearchBar } from "@/features/dashboard/_shared/search";
import { useFilters } from "@/lib/nuqs-params";
import { visitColumns } from "./columns";

export default function VisitsTable() {
  const [{ q }] = useFilters();
  const visits = useQuery(api.employee.visits.q.list);

  if (visits === undefined) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border">
        <Spinner />
      </div>
    );
  }

  return (
    <DataTable
      columns={visitColumns}
      data={visits}
      q={q}
      searchColumn="fullName"
    >
      <SearchBar placeholder="Search visits..." />
    </DataTable>
  );
}
