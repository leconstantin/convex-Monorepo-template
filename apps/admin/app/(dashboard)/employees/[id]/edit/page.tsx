import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import { EmployeeEditor } from "@/features/dashboard/employees/editor";

export const metadata: Metadata = {
  title: "Edit Employee",
};

export default async function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <PageHeader title="Edit Employee" />
      <div className="flex flex-1 flex-col">
        <div className="container flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <EmployeeEditor employeeId={id} />
        </div>
      </div>
    </>
  );
}
