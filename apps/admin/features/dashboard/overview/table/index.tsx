"use client";

import { api } from "@v1/backend/convex/_generated/api";
import { Button } from "@workspace/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@workspace/ui/components/input-group";
import { Spinner } from "@workspace/ui/components/spinner";
import { useQuery } from "convex-helpers/react/cache/hooks";
import { PlusIcon, SearchIcon, UserRoundPlusIcon } from "lucide-react";
import Link from "next/link";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";

export default function OverviewTable() {
  const employees = useQuery(api.admin.employees.q.list);
  if (employees === undefined) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border">
        <Spinner />
      </div>
    );
  }
  if (employees.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border">
        <Empty>
          <EmptyHeader>
            <EmptyMedia className="size-16 rounded-full" variant="icon">
              <UserRoundPlusIcon className="text-muted-foreground size-8" />
            </EmptyMedia>
            <EmptyTitle>No Employees Yet</EmptyTitle>
            <EmptyDescription>
              You haven&apos;t created any employees yet. Get started by
              creating your first employee.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center gap-2">
            <Button nativeButton={false} render={<Link href="/new" />}>
              <PlusIcon strokeWidth={2.5} />
              Create Employee
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    );
  }

  return (
    <DataTable columns={columns} data={employees ?? []}>
      <InputGroup className="max-w-sm rounded-lg">
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
    </DataTable>
  );
}
