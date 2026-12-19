import {
  SidebarInset,
  SidebarProvider,
} from "@workspace/ui/components/sidebar";
import { redirect } from "next/navigation";
import MobileHeader from "@/features/dashboard/_shared/mobile-header";
import { AppSidebar } from "@/features/dashboard/_shared/sidebar";
import { isAuthenticated } from "@/lib/auth-server";
import { api } from "@v1/backend/convex/_generated/api";
import { fetchAuthQuery } from "@/lib/auth-server";
export default async function AdminLayout(props: LayoutProps<"/">) {
  if (!(await isAuthenticated())) {
    redirect("/login");
  }
  const hasAccess = await fetchAuthQuery(
    api.auth.appAccess.getCurrentAppAccess,
    { app: "employee" }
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
