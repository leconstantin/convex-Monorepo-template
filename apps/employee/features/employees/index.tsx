"use client";

import { api } from "@v1/backend/convex/_generated/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { useQuery } from "convex-helpers/react/cache/hooks";

export default function Employees() {
  const employees = useQuery(api.web.employees.q.list);

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Employees</CardTitle>
        <CardDescription>
          {employees === undefined
            ? "Loading employees..."
            : `${employees.length} ${employees.length === 1 ? "employee" : "employees"}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {employees !== undefined && employees.length === 0 ? (
          <p className="text-muted-foreground text-sm">No employees yet.</p>
        ) : null}
        {employees !== undefined && employees.length > 0 ? (
          <ul className="flex flex-col divide-y">
            {employees.map((employee) => (
              <li className="flex flex-col gap-1 py-3" key={employee._id}>
                <span className="font-medium">{employee.name}</span>
                <span className="text-muted-foreground text-sm">
                  {employee.jobTitle} · {employee.department}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  );
}
