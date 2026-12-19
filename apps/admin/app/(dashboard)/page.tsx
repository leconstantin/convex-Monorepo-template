import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import { OverviewCards } from "@/features/dashboard/overview/cards";
import OverviewTable from "@/features/dashboard/employees/table";
export const metadata: Metadata = {
  title: "Employees Overview",
};
export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <div className="@container/main flex container  h-full flex-col gap-6">
        <OverviewCards />
        <OverviewTable />
      </div>
    </>
  );
}
