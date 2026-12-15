"use client";

import { api } from "@v1/backend/convex/_generated/api";
import type { Id } from "@v1/backend/convex/_generated/dataModel";
import { Button } from "@workspace/ui/components/button";
import { useQuery } from "convex-helpers/react/cache/hooks";
import { ArrowLeft, Pencil } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";

export function EmployeeDetails({ employeeId }: { employeeId: string }) {
  const employee = useQuery(api.admin.employees.q.getById, {
    id: employeeId as Id<"employees">,
  });
  const router = useRouter();

  if (employee === undefined) {
    return <p className="text-muted-foreground">Loading employee...</p>;
  }

  if (employee === null) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p>Employee not found.</p>
        <Button onClick={() => router.push("/")} variant="outline">
          <ArrowLeft />
          Back to overview
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{employee.name}</h2>
          <p className="text-muted-foreground">{employee.jobTitle}</p>
        </div>
        <Button
          onClick={() =>
            router.push(`/employees/${employee._id}/edit` as Route)
          }
        >
          <Pencil />
          Edit employee
        </Button>
      </div>
      <dl className="grid gap-6 rounded-lg border p-6 sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground text-sm">Email</dt>
          <dd className="mt-1 break-all">{employee.email}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-sm">Department</dt>
          <dd className="mt-1">{employee.department}</dd>
        </div>
      </dl>
    </div>
  );
}
