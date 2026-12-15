import type { Metadata } from "next";
import Tasks from "@/features/tasks";
export const metadata: Metadata = {
  title: "Web Tasks",
};
export default function Page() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <Tasks />
    </div>
  );
}
