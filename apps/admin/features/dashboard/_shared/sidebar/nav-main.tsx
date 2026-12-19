"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@workspace/ui/components/sidebar";
import { cn } from "cn";
import type { LucideIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

export function NavMain({
  items,
  pathname,
  className,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
  }[];
  pathname: string;
  className?: string;
}) {
  return (
    <SidebarGroup className={cn(className)}>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                // className="text-muted-foreground"
                isActive={pathname === item.url}
                render={<Link href={item.url as Route} />}
                tooltip={item.title}
              >
                {item.icon && <item.icon className="textforeground/70" />}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
