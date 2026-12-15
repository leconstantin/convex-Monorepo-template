"use client";

import { api } from "@v1/backend/convex/_generated/api";
import type { Id } from "@v1/backend/convex/_generated/dataModel";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Input } from "@workspace/ui/components/input";
import { useMutation } from "convex/react";
import { useQuery } from "convex-helpers/react/cache/hooks";
import { Trash2 } from "lucide-react";
import type { ChangeEvent, FormEvent } from "react";
import { useCallback, useState } from "react";

interface TaskItemProps {
  id: Id<"tasks">;
  isCompleted: boolean;
  onRemove: (id: Id<"tasks">) => void;
  onToggle: (id: Id<"tasks">) => void;
  text: string;
}

function TaskItem({
  id,
  isCompleted,
  onRemove,
  onToggle,
  text,
}: TaskItemProps) {
  const handleToggle = useCallback(() => {
    onToggle(id);
  }, [id, onToggle]);

  const handleRemove = useCallback(() => {
    onRemove(id);
  }, [id, onRemove]);

  return (
    <li className="hover:bg-muted/60 flex items-center gap-2 rounded-lg px-1 py-1.5">
      <Checkbox
        aria-label={isCompleted ? `Mark "${text}" open` : `Mark "${text}" done`}
        checked={isCompleted}
        onCheckedChange={handleToggle}
      />
      <span
        className={
          isCompleted
            ? "text-muted-foreground min-w-0 flex-1 line-through"
            : "min-w-0 flex-1"
        }
      >
        {text}
      </span>
      <Button
        aria-label={`Delete ${text}`}
        onClick={handleRemove}
        size="icon-sm"
        type="button"
        variant="ghost"
      >
        <Trash2 />
      </Button>
    </li>
  );
}

export default function Tasks() {
  const tasks = useQuery(api.tasks.list);
  const createTask = useMutation(api.tasks.create);
  const toggleTask = useMutation(api.tasks.toggle);
  const removeTask = useMutation(api.tasks.remove);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const remaining = tasks?.filter((task) => !task.isCompleted).length ?? 0;

  function onTextChange(event: ChangeEvent<HTMLInputElement>) {
    setText(event.target.value);
  }

  function toggle(id: Id<"tasks">) {
    toggleTask({ id });
  }

  function remove(id: Id<"tasks">) {
    removeTask({ id });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = text.trim();
    if (!next || submitting) {
      return;
    }
    setSubmitting(true);
    try {
      await createTask({ text: next });
      setText("");
    } finally {
      setSubmitting(false);
    }
  }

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
        <form className="flex gap-2" onSubmit={onSubmit}>
          <Input
            aria-label="New task"
            disabled={submitting}
            onChange={onTextChange}
            placeholder="Add a task"
            value={text}
          />
          <Button
            disabled={submitting || text.trim().length === 0}
            type="submit"
          >
            Add
          </Button>
        </form>
        {tasks !== undefined && tasks.length === 0 ? (
          <p className="text-muted-foreground text-sm">No tasks yet.</p>
        ) : null}
        {tasks !== undefined && tasks.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {tasks.map((task) => (
              <TaskItem
                id={task._id}
                isCompleted={task.isCompleted}
                key={task._id}
                onRemove={remove}
                onToggle={toggle}
                text={task.text}
              />
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  );
}
