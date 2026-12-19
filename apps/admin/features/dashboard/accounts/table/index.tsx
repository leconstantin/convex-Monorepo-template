"use client";

import { DataTable } from "@workspace/ui/components/data-table";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/toast";
import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useFilters } from "@/lib/nuqs-params";
import { SearchBar } from "../../_shared/search";
import { columns } from "./columns";

export interface Account {
  banned?: boolean | null;
  banReason?: string | null;
  createdAt?: number | string | Date;
  email: string;
  emailVerified?: boolean;
  id: string;
  image?: string | null;
  name: string;
  role?: string;
}

export default function AccountsTable() {
  const [{ q }] = useFilters();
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
    <DataTable columns={columns} data={accounts} q={q} searchColumn="name">
      <SearchBar />
    </DataTable>
  );
}
