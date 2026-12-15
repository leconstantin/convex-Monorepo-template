"use client";

import { api } from "@v1/backend/convex/_generated/api";
import type { Id } from "@v1/backend/convex/_generated/dataModel";
import { Button } from "@workspace/ui/components/button";
import { useQuery } from "convex-helpers/react/cache/hooks";
import { ArrowLeft } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { EmployeeForm } from "../new/form";

export function EmployeeEditor({ employeeId }: { employeeId: string }) {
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
    <div className="flex flex-col gap-4">
      <Button
        className="self-start"
        onClick={() => router.push(`/employees/${employee._id}` as Route)}
        variant="outline"
      >
        <ArrowLeft />
        Back to employee
      </Button>
      <EmployeeForm employee={employee} />
    </div>
  );
}
