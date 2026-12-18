"use client";
import { usePortalLocation } from "@/providers/PortalLocationProvider";
export function useProfileLocation(organizationId: string | undefined) {
  const { scope, locations, locationId, ready, error, select } =
    usePortalLocation();
  const available = ready && !error && scope.organizationId === organizationId;
  return {
    locations: available ? locations : [],
    locationId: available ? locationId : null,
    select,
    status: error
      ? "Location unavailable"
      : ready
        ? "No locations"
        : "Loading…",
    timeZone: available
      ? locations.find((location) => location.id === locationId)?.timezone
      : undefined,
  };
}
