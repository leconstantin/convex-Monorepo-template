import type { Metadata } from "next";
import Tasks from "@/features/tasks/tasks";
export const metadata: Metadata = {
  title: "Admin Tasks",
};
export default function TasksPage() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <Tasks />
    </div>
  );
}
