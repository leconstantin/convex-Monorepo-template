"use client";
import Disconnected from "@workspace/ui/custom/disconnected";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Toaster } from "@workspace/ui/components/toast";
import { TailwindIndicator } from "./tailwind-indicator";
import { ThemeProvider } from "./theme-provider";
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <NuqsAdapter>{children}</NuqsAdapter>
      <Disconnected />
      <Toaster showClose={false} />
      <TailwindIndicator />
    </ThemeProvider>
  );
}
