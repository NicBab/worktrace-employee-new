"use client";

import type { ReactNode } from "react";
import { usePortalLocation } from "@/providers/PortalLocationProvider";

export function PortalLocationContent({ children }: { children: ReactNode }) {
  const { ready, error, locationId } = usePortalLocation();
  if (!ready || !locationId)
    return (
      <div
        role={error ? "alert" : "status"}
        className="rounded-lg border border-border p-4 text-sm text-muted-foreground"
      >
        {error
          ? "Unable to verify location access. Refresh or contact your administrator."
          : ready
            ? "No authorized locations. Contact your administrator."
            : "Checking location access…"}
      </div>
    );
  return <div key={locationId}>{children}</div>;
}
