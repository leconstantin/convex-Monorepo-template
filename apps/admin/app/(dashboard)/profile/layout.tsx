import type { Metadata } from "next";
import { PageHeader } from "@/features/dashboard/_shared/page-header";
import SettingTabs from "@/features/dashboard/profile/tabs";
export const metadata: Metadata = {
  title: "Settings",
};
export default function SettingsLayout(props: LayoutProps<"/">) {
  return (
    <>
      <PageHeader title="Profile" />
      <div className="container flex flex-col gap-8">
        <SettingTabs />
        {props.children}
      </div>
    </>
  );
}
