"use client";

import { api } from "@v1/backend/convex/_generated/api";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { useQuery } from "convex-helpers/react/cache/hooks";

export function OverviewCards() {
  const stats = useQuery(api.admin.employees.q.employeeStats);

  const sectionCards = [
    {
      title: "Total Employees",
      value: stats === undefined ? "—" : stats.total.toString(),
    },
    {
      title: "Departments",
      value: stats === undefined ? "—" : stats.departments.toString(),
    },
    {
      title: "Added This Month",
      value: stats === undefined ? "—" : stats.addedThisMonth.toString(),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 @xl/main:grid-cols-3 @5xl/main:grid-cols-3">
      {sectionCards.map((item) => (
        <Card
          className="bg-muted/80 dark:bg-card border ring-0"
          key={item.title}
        >
          <CardHeader>
            <CardDescription>{item.title}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {item.value}
            </CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
