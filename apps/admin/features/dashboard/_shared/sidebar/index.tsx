"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@workspace/ui/components/sidebar";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Authenticated, AuthLoading } from "convex/react";
import {
  CommandIcon,
  EllipsisVerticalIcon,
  HouseIcon,
  ShieldAlertIcon,
  TrendingUpIcon,
  UserRoundGroupIcon,
  UserRoundStarIcon,
  UserRoundStethoscopeIcon,
  UsersIcon,
  UsersRoundIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as React from "react";
import { siteConfig } from "@/config/site";
import { NavMain } from "@/features/dashboard/_shared/sidebar/nav-main";
import { NavUser } from "@/features/dashboard/_shared/sidebar/nav-user";

const data = {
  navMain: [
    {
      title: "Overview",
      url: "/",
      icon: HouseIcon,
    },

    {
      title: "Employees",
      url: "/employees",
      icon: UserRoundStethoscopeIcon,
    },
   
    
  ],

  navSecondary: [ {
      title: "Accounts",
      url: "/accounts",
      icon: UsersRoundIcon,
    },],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<Link href="/" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">{siteConfig.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} pathname={pathname} />
        <NavMain items={data.navSecondary} pathname={pathname} className="mt-auto"/>

        {/* <NavDocuments items={data.navSecondary} pathname={pathname} /> */}
      </SidebarContent>
      <SidebarFooter className="hidden md:flex">
        <Authenticated>
          <NavUser />
        </Authenticated>
        <AuthLoading>
          <SidebarMenuButton className="aria-expanded:bg-muted" size="lg">
            <Skeleton className="size-8 rounded-full" />
            <div className="grid flex-1 gap-1 text-left text-sm leading-tight">
              <Skeleton className="h-2 w-30" />
              <Skeleton className="h-2 w-15" />
            </div>
            <EllipsisVerticalIcon className="text-muted-foreground ml-auto size-4" />
          </SidebarMenuButton>
        </AuthLoading>
      </SidebarFooter>
    </Sidebar>
  );
}
