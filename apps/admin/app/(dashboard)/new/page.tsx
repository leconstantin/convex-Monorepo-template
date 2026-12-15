import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import { NewForm } from "@/features/dashboard/new/form";
export const metadata: Metadata = {
  title: "New Employee",
};
export default function NewPage() {
  return (
    <>
      <PageHeader title="New Employee" />
      <div className="container flex flex-col gap-4">
        <NewForm />
      </div>
    </>
  );
}
