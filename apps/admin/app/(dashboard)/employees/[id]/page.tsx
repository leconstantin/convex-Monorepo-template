import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import { EmployeeDetails } from "@/features/dashboard/employees/detail";

export const metadata: Metadata = {
  title: "Employee Details",
};

export default async function EmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <PageHeader title="Employee Details" />
      <div className="flex flex-1 flex-col">
        <div className="container flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <EmployeeDetails employeeId={id} />
        </div>
      </div>
    </>
  );
}
