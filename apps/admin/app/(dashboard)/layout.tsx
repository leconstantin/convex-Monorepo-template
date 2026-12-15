import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth-server";
export default async function AdminLayout(props: LayoutProps<"/">) {
  if (!(await isAuthenticated())) {
    redirect("/login");
  }
  return <main>{props.children}</main>;
}
