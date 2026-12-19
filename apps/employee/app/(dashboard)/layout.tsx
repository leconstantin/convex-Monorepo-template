import { api } from "@v1/backend/convex/_generated/api";
import {
  SidebarInset,
  SidebarProvider,
} from "@workspace/ui/components/sidebar";
import { fetchQuery } from "convex/nextjs";
import { redirect } from "next/navigation";
import MobileHeader from "@/features/dashboard/_shared/mobile-header";
import { AppSidebar } from "@/features/dashboard/_shared/sidebar";
import { getToken, isAuthenticated } from "@/lib/auth-server";
export default async function AdminLayout(props: LayoutProps<"/">) {
  if (!(await isAuthenticated())) {
    redirect("/login");
  }
  const hasAccess = await fetchQuery(
    api.auth.appAccess.getCurrentAppAccess,
    { app: "employee" },
    { token: await getToken() }
  );
  if (!hasAccess) {
    redirect("/login?error=access_denied");
  }
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 64)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="sidebar" />
      <SidebarInset className="pb-10">
        <MobileHeader />
        {props.children}
      </SidebarInset>
    </SidebarProvider>
  );
}
