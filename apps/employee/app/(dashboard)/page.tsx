import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";

import Employees from "@/features/employees";
export const metadata: Metadata = {
  title: "Employees Overview",
};
export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <div className="@container/main flex container  h-full flex-col gap-6">
    <Employees />
      </div>
    </>
  );
}
