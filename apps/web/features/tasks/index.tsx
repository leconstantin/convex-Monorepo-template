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

export default function Tasks() {
  const tasks = useQuery(api.tasks.list);

  const remaining = tasks?.filter((task) => !task.isCompleted).length ?? 0;

  return (
    <Card className="mx-auto w-full max-w-lg">
      <CardHeader>
        <CardTitle>Todos</CardTitle>
        <CardDescription>
          {tasks === undefined
            ? "Loading your list…"
            : `${remaining} open ${remaining === 1 ? "task" : "tasks"}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {tasks !== undefined && tasks.length === 0 ? (
          <p className="text-muted-foreground text-sm">No tasks yet.</p>
        ) : null}
        {tasks !== undefined && tasks.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {tasks.map((task) => (
              <li
                className="hover:bg-muted/60 flex items-center gap-2 rounded-lg px-1 py-1.5"
                key={task._id}
              >
                <span
                  className={
                    task.isCompleted
                      ? "text-muted-foreground min-w-0 flex-1 line-through"
                      : "min-w-0 flex-1"
                  }
                >
                  {task.text}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  );
}
