import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import { AppAccessSheet } from "@/features/dashboard/accounts/app-access-sheet";
import { CreateAccountDialog } from "@/features/dashboard/accounts/create-account-dialog";
import AccountsTable from "@/features/dashboard/accounts/table";

export const metadata: Metadata = {
  title: "Accounts",
};

export default function AccountsPage() {
  return (
    <>
      <PageHeader title="Accounts">
        <div className="ml-auto flex items-center gap-2">
          <AppAccessSheet />
          <CreateAccountDialog />
        </div>
      </PageHeader>
      <div className="container flex h-full flex-col gap-6">
        <AccountsTable />
      </div>
    </>
  );
}
