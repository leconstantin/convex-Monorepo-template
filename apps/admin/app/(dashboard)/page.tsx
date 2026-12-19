import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import { OverviewCards } from "@/features/dashboard/overview/cards";
import VisitsTable from "@/features/dashboard/visits/table/index";
export const metadata: Metadata = {
  title: "Visits Overview",
};
export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <div className="@container/main container flex h-full flex-col gap-6">
        <OverviewCards />
        <VisitsTable />
      </div>
    </>
  );
}
