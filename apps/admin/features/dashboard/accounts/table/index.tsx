"use client";

import { Spinner } from "@workspace/ui/components/spinner";
import { useCallback, useEffect, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { CreateAccountDialog } from "../create-account-dialog";
import { AppAccessSheet } from "../app-access-sheet";
import { columns } from "./columns";
import { SearchBar } from "../../_shared/search";

export type Account = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  emailVerified?: boolean;
  createdAt?: number | string | Date;
  role?: string;
  banned?: boolean | null;
  banReason?: string | null;
};

export default function AccountsTable() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setLoading] = useState(true);

  const loadAccounts = useCallback(async () => {
    setLoading(true);
    const { data, error } = await authClient.admin.listUsers({
      query: {
        limit: 100,
        sortBy: "createdAt",
        sortDirection: "desc",
      },
    });

    if (error) {
      toast.add({
        description: error.message || "Unable to load accounts.",
        title: "Unable to load accounts",
        type: "error",
      });
      setAccounts([]);
    } else {
      setAccounts((data?.users ?? []) as Account[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadAccounts();
    window.addEventListener("accounts-changed", loadAccounts);
    return () => window.removeEventListener("accounts-changed", loadAccounts);
  }, [loadAccounts]);

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border">
        <Spinner />
      </div>
    );
  }

  return (
    <DataTable columns={columns} data={accounts} searchColumn="name">
    <SearchBar />
    </DataTable>
  );
}
