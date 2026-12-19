import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import AccountsTable from "@/features/dashboard/accounts/table";
import { AppAccessSheet } from "@/features/dashboard/accounts/app-access-sheet";
import { CreateAccountDialog } from "@/features/dashboard/accounts/create-account-dialog";

export const metadata: Metadata = {
  title: "Accounts",
};

export default function AccountsPage() {
  return (
    <>
      <PageHeader title="Accounts" >
       <div className="flex items-center gap-2 ml-auto">
           <AppAccessSheet />
      <CreateAccountDialog />
       </div>
      </PageHeader>
      <div className="container pt-10 flex h-full flex-col gap-6">
        <AccountsTable />
      </div>
    </>
  );
}
