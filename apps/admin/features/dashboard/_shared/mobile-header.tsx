"use client";

import { api } from "@v1/backend/convex/_generated/api";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Button } from "@workspace/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  SidebarMenuButton,
  useSidebar,
} from "@workspace/ui/components/sidebar";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { useQuery } from "convex-helpers/react/cache/hooks";
import {
  ChevronDownIcon,
  CircleQuestionMarkIcon,
  CircleUserRoundIcon,
  EllipsisVerticalIcon,
  LightbulbIcon,
  LogOutIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useState } from "react";
import { FeedbackDialog } from "./sidebar/feedback";

const NAME_PART_SEPARATOR = /\s+/u;
export default function MobileHeader() {
  const user = useQuery(api.auth.user.getCurrentUser);
  const { resolvedTheme, setTheme } = useTheme();
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const { setOpenMobile } = useSidebar();
  if (user === undefined) {
    return (
      <SidebarMenuButton className="aria-expanded:bg-muted md:hidden" size="lg">
        <Skeleton className="size-8 rounded-full" />
        <div className="grid flex-1 gap-1 text-left text-sm leading-tight">
          <Skeleton className="h-2 w-30" />
          <Skeleton className="h-2 w-15" />
        </div>
        <EllipsisVerticalIcon className="text-muted-foreground ml-auto size-4" />
      </SidebarMenuButton>
    );
  }
  const initials = user.name
    .split(NAME_PART_SEPARATOR)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };
  return (
    <>
      <div className="bg-background sticky top-0 z-50 flex items-center justify-between px-4 py-3.5 md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger
            className="w-fit"
            render={
              <Button
                className="aria-expanded:bg-muted px-0 pr-2"
                size="lg"
                variant="ghost"
              />
            }
          >
            <Avatar className="size-7">
              <AvatarImage alt={user.name} src={user.image ?? undefined} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>

            <span className="truncate text-sm font-medium">{user.name}</span>
            <ChevronDownIcon className="text-muted-foreground group-hover/menu-button:text-foreground ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="min-w-75 md:hidden"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="size-8">
                    <AvatarImage
                      alt={user.name}
                      src={user.image ?? undefined}
                    />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>

                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="text-foreground truncate font-medium">
                      {user.name}
                    </span>
                    <span className="text-muted-foreground truncate text-xs">
                      {user.email}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                className="hover:bg-accent"
                nativeButton={false}
                render={<Link href="/profile" />}
              >
                <CircleUserRoundIcon />
                My Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsFeedbackOpen(true)}>
                <LightbulbIcon />
                Feedback
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CircleQuestionMarkIcon />
                Help
              </DropdownMenuItem>
              <DropdownMenuItem onClick={toggleTheme}>
                {resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
                {resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              nativeButton={false}
              render={<Link href="/logout" />}
            >
              <LogOutIcon />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          className="text-muted-foreground"
          onClick={() => setOpenMobile(true)}
          size="icon-lg"
          variant="ghost"
        >
          <MenuIcon className="size-5" strokeWidth={2.5} />
        </Button>
      </div>
      <FeedbackDialog onOpenChange={setIsFeedbackOpen} open={isFeedbackOpen} />
    </>
  );
}
