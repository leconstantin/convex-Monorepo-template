import type { Metadata } from "next";
import { LogoutIndicator } from "@/features/auth/logout";

export const metadata: Metadata = {
  title: "Log out",
};

export default function LogoutPage() {
  return <LogoutIndicator />;
}
