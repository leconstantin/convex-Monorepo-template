import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import AccountsTable from "@/features/dashboard/accounts/table";

export const metadata: Metadata = {
  title: "Accounts",
};

export default function AccountsPage() {
  return (
    <>
      <PageHeader title="Accounts" />
      <div className="container flex h-full flex-col gap-6">
        <AccountsTable />
      </div>
    </>
  );
}
