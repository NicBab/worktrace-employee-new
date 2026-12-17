"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import {
  usePortalLocationContextQuery,
  type PortalLocation,
} from "@/store/api/locationContextApi";
type Scope = { organizationId: string; customerId?: string; userId: string };
type Value = {
  locationId: string | null;
  locations: PortalLocation[];
  ready: boolean;
  scope: Scope;
  select: (id: string) => void;
  refresh: () => void;
  error: boolean;
};
const Context = createContext<Value | null>(null);
export function usePortalLocation() {
  const value = useContext(Context);
  if (!value) throw new Error("Location scope required");
  return value;
}
export function PortalLocationScope({
  scope,
  children,
}: {
  scope: Scope;
  children: ReactNode;
}) {
  return (
    <Scoped key={JSON.stringify(scope)} scope={scope}>
      {children}
    </Scoped>
  );
}
function Scoped({ scope, children }: { scope: Scope; children: ReactNode }) {
  const query = usePortalLocationContextQuery(scope, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 15000,
  });
  const [selected, setSelected] = useState<string | null>(null);
  const ready = !query.isError && !query.isLoading && !!query.currentData;
  const locations = ready ? query.currentData!.locations : [];
  const preferred = query.currentData?.preferredLocationId;
  const locationId =
    locations.find((l) => l.id === selected)?.id ??
    locations.find((l) => l.id === preferred)?.id ??
    locations[0]?.id ??
    null;
  return (
    <Context.Provider
      value={{
        scope,
        locations,
        locationId,
        ready,
        error: query.isError,
        select: (id) => {
          if (locations.some((l) => l.id === id)) setSelected(id);
        },
        refresh: () => {
          void query.refetch();
        },
      }}
    >
      {children}
    </Context.Provider>
  );
}
