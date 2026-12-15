import type { Metadata } from "next";
import Employees from "@/features/employees";
export const metadata: Metadata = {
  title: "Employees",
};
export default function Page() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <Employees />
    </div>
  );
}
