import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";

import Visits from "@/features/dashboard/visits/table";
export const metadata: Metadata = {
  title: "Visits Overview",
};
export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <div className="@container/main container flex h-full flex-col gap-6">
        <Visits />
      </div>
    </>
  );
}
