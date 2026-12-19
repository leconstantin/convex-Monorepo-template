"use client";

import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import type { BetterFetchOption } from "better-auth/client";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
export function GoogleSignIn() {
  const [isLoading, setIsLoading] = useState(false);
  const [lastMethod, setLastMethod] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    setLastMethod(authClient.getLastUsedLoginMethod());
  }, []);
  const handleGoogleSignIn = async () => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("error") === "access_denied") {
      url.searchParams.delete("error");
      router.replace(
        `${url.pathname}${url.search}${url.hash}` as Route,
        { scroll: false }
      );
    }
    await authClient.signIn.social(
      {
        callbackURL: "/",
        provider: "google",
      },
      {
        onError: (ctx) => {
          setIsLoading(false);
          toast.add({
            description: ctx.error.message,
            title: "Google sign-in failed",
            type: "error",
          });
        },
        onRequest: () => {
          setIsLoading(true);
        },
        onSuccess: () => {
          setIsLoading(false);
        },
      } satisfies BetterFetchOption
    );
  };
  return (
    <Button
      className="fontsemibold border-foreground/20 relative w-full rounded-xl border"
      disabled={isLoading}
      onClick={handleGoogleSignIn}
      size="xl"
      variant="headless"
    >
      {isLoading ? <Spinner /> : <FcGoogle />}
      Continue with Google
      {lastMethod && lastMethod === "google" && (
        <Badge className="absolute -top-2 right-0">Last used</Badge>
      )}
    </Button>
  );
}
