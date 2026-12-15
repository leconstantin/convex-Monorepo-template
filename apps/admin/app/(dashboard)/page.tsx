import type { Metadata } from "next";
import Link from "next/link";
import Tasks from "@/features/tasks/tasks";
export const metadata: Metadata = {
  title: "Admin Tasks",
};
export default function TasksPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6">
      <Link href="/logout">Logout</Link>
      <Tasks />
    </div>
  );
}
