import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import VisitsTable from "@/features/dashboard/visits/table/index";

export const metadata: Metadata = { title: "Visits" };

export default function VisitsPage() {
  return (
    <>
      <PageHeader title="Visits" />
      <div className="container flex h-full flex-col gap-6">
        <VisitsTable />
      </div>
    </>
  );
}
