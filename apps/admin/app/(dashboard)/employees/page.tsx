import { Button } from "@workspace/ui/components/button";
import { PlusIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import OverviewTable from "@/features/dashboard/employees/table";
export const metadata: Metadata = {
  title: "Employees",
};
export default function EmployeesPage() {
  return (
    <>
      <PageHeader title="Employees">
        <Button
          className="ml-auto"
          nativeButton={false}
          render={<Link href="/new" />}
        >
          <PlusIcon strokeWidth={2.5} />
          New
        </Button>
      </PageHeader>
      <div className="container flex h-full flex-col pt-10 gap-6">
        <OverviewTable />
      </div>
    </>
  );
}
