"use client";

import { Button } from "@workspace/ui/components/button";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

export function LogoutIndicator() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const logout = useCallback(async () => {
    setErrorMessage(null);
    try {
      const { error } = await authClient.signOut();
      if (error) {
        const { data: session } = await authClient.getSession();
        if (session) {
          setErrorMessage(error.message || "We couldn't sign you out.");
          return;
        }
      }
      router.replace("/login");
      router.refresh();
    } catch (e) {
      setErrorMessage(
        e instanceof Error ? e.message : "We couldn't sign you out."
      );
    }
  }, [router]);

  useEffect(() => {
    logout();
  }, [logout]);

  if (errorMessage) {
    return (
      <div
        className="flex h-screen flex-col items-center justify-center gap-3"
        role="alert"
      >
        <p className="font-medium">Sign out failed</p>
        <p className="text-muted-foreground text-sm">{errorMessage}</p>
        <Button onClick={logout} variant="outline">
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div
      className="flex h-screen flex-col items-center justify-center gap-2"
      role="status"
    >
      <p className="shimmer font-medium">Signing you out</p>
      <p className="text-muted-foreground text-sm">Please wait...</p>
    </div>
  );
}
