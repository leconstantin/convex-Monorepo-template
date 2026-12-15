"use client";

import { useOnlineStatus } from "@workspace/ui/hooks/is-offline";
import { LoaderIcon } from "lucide-react";

export default function Disconnected() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }
  return (
    <div className="bg-background ring-foreground/10 fixed bottom-10 left-1/2 z-50 flex w-full max-w-70 -translate-x-1/2 items-center gap-4 rounded-xl px-4 py-3 ring invert md:max-w-sm">
      <LoaderIcon className="size-4 animate-spin duration-75" />
      <div className="flex items-center gap-1 text-sm font-medium tracking-tight">
        <p>Reconnecting.</p>
        <p className="text-muted-foreground">Just a moment...</p>
      </div>
    </div>
  );
}
