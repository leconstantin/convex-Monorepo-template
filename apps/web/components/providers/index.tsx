"use client";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Toaster } from "../ui/toast";
import Disconnected from "./disconnected";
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
