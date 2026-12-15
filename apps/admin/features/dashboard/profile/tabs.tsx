"use client";
import { Button } from "@workspace/ui/components/button";
import { cn } from "cn";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  {
    label: "General",
    path: "/profile",
  },
  {
    label: "Account sessions",
    path: "/profile/sessions",
  },
];
export default function ProfileTabs() {
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-2">
      {tabs.map((t) => (
        <Button
          className={cn(
            pathname === t.path ? "text-foreground" : "text-muted-foreground"
          )}
          key={t.label}
          nativeButton={false}
          render={<Link href={t.path as Route} />}
          variant={pathname === t.path ? "secondary" : "ghost"}
        >
          {t.label}
        </Button>
      ))}
    </div>
  );
}
