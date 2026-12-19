"use client";

import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/toast";
import { cn } from "cn";
import { useEffect, useState } from "react";
import { FaChrome } from "react-icons/fa";
import { UAParser } from "ua-parser-js";
import { authClient } from "@/lib/auth-client";

interface SessionRow {
  createdAt: Date;
  device: string;
  id: string;
  isCurrent: boolean;
  location: string;
  token: string;
  updatedAt: Date;
}

function parseDevice(userAgent: string | null | undefined) {
  if (!userAgent) {
    return "Unknown device";
  }
  const { browser, os } = UAParser(userAgent);
  return (
    [os.name, browser.name].filter(Boolean).join(" · ") || "Unknown device"
  );
}

// Free, no-key IP geolocation for light traffic. Swap for ipinfo.io/MaxMind in prod.
async function resolveLocation(ip: string | null | undefined) {
  if (!ip || ip === "127.0.0.1" || ip === "::1") {
    return "Local / unknown";
  }
  try {
    const res = await fetch(`https://ipapi.co/${ip}/json/`);
    const data = await res.json();
    return (
      [data.city, data.country_name].filter(Boolean).join(", ") || "Unknown"
    );
  } catch {
    return "Unknown";
  }
}

export function Sessions() {
  const [rows, setRows] = useState<SessionRow[] | null>(null);
  const { data: current, isPending: isSessionPending } =
    authClient.useSession();

  useEffect(() => {
    if (isSessionPending) {
      return;
    }
    async function load() {
      const { data } = await authClient.listSessions();
      if (!data) {
        return setRows([]);
      }

      const enriched = await Promise.all(
        data.map(async (s) => ({
          createdAt: new Date(s.createdAt),
          device: parseDevice(s.userAgent),
          id: s.id,
          isCurrent: s.token === current?.session.token,
          location: await resolveLocation(s.ipAddress),
          token: s.token,
          updatedAt: new Date(s.updatedAt),
        }))
      );
      setRows(enriched);
    }
    load();
  }, [current?.session.token, isSessionPending]);

  async function handleRevoke(token: string) {
    const { error } = await authClient.revokeSession({ token });
    if (error) {
      toast.add({
        description: error.message || "Failed to revoke session",
        title: "Could not revoke session",
        type: "error",
      });
      return;
    }
    setRows((prev) => prev?.filter((r) => r.token !== token) ?? null);
    toast.add({
      description: "The session was signed out.",
      title: "Session revoked",
      type: "success",
    });
  }

  if (!rows) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex h-full flex-col gap-7.5">
        {rows.map((session) => (
          <div className="flex items-center gap-4" key={session.id}>
            <FaChrome
              className={cn(
                "text-muted-foreground/50 size-10",
                session.isCurrent && "text-blue-500"
              )}
            />
            <div className="text-sm">
              <p className="font-medium">{session.device}</p>
              <p
                className={cn(
                  "text-muted-foreground",
                  session.isCurrent && "text-blue-500"
                )}
              >
                {session.isCurrent
                  ? "Current Session"
                  : `Last seen ${session.location || "Unknown Location"}`}
              </p>
            </div>
            {!session.isCurrent && (
              <Button
                className="ml-auto"
                onClick={() => handleRevoke(session.token)}
                size="sm"
                variant="secondary"
              >
                Sign Out
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
