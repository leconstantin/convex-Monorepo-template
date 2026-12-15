import type { Metadata } from "next";
import Tasks from "@/features/tasks/tasks";
export const metadata: Metadata = {
  title: "Tasks",
};
export default function TasksPage() {
  return (
    <div className="flex flex-1 items-start justify-center p-6 sm:p-10">
      <Tasks />
    </div>
  );
}
