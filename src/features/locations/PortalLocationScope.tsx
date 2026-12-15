"use client";
import { PortalDropdown, PortalOption } from "./PortalMenus";
import { RefreshCw } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { usePortalLocationContextQuery, type PortalLocation } from "@/store/api/locationContextApi";
type Scope = { organizationId: string; customerId?: string; userId: string };
type Value = { locationId: string | null; locations: PortalLocation[]; ready: boolean; scope: Scope; select: (id: string) => void; refresh: () => void; error: boolean };
const Context = createContext<Value | null>(null);
export function usePortalLocation() { const value = useContext(Context); if (!value) throw new Error("Location scope required"); return value; }
export function PortalLocationScope({ scope, children }: { scope: Scope; children: ReactNode }) {
  return <Scoped key={JSON.stringify(scope)} scope={scope}>{children}</Scoped>;
}
function Scoped({ scope, children }: { scope: Scope; children: ReactNode }) {
  const query = usePortalLocationContextQuery(scope, { refetchOnMountOrArgChange: true, pollingInterval: 15000 });
  const [selected, setSelected] = useState<string | null>(null);
  const ready = !query.isError && !query.isLoading && !!query.currentData;
  const locations = ready ? query.currentData!.locations : [];
  const preferred = query.currentData?.preferredLocationId;
  const locationId = locations.find(l => l.id === selected)?.id ?? locations.find(l => l.id === preferred)?.id ?? locations[0]?.id ?? null;
  return <Context.Provider value={{ scope, locations, locationId, ready, error: query.isError, select: id => { if (locations.some(l => l.id === id)) setSelected(id); }, refresh: () => { void query.refetch(); } }}>{children}</Context.Provider>;
}
export function PortalLocationSelector() {
  const { locations, locationId, ready, error, select, refresh } = usePortalLocation();
  const active = locations.find(l => l.id === locationId);
  return <div className="flex items-center gap-2 border-t border-border px-4 py-1.5">
    <PortalDropdown kind="location" heading="Your locations" label={active?.name ?? (error ? "Unavailable" : ready ? "No authorized locations" : "Loading locations…")} subtitle={active?.code ?? "Location"}>{close => <><div className="max-h-72 overflow-y-auto p-2">{locations.map(l => <PortalOption key={l.id} kind="location" label={l.name} subtitle={l.code} selected={l.id===locationId} onClick={()=>{select(l.id);close()}}/>)}</div><div className="border-t border-border p-2"><button type="button" onClick={refresh} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent"><RefreshCw className="size-4"/>Refresh locations</button></div></>}</PortalDropdown>
  </div>;
}
export function PortalLocationContent({ children }: { children: ReactNode }) {
  const { ready, error, locationId } = usePortalLocation();
  if (!ready || !locationId) return <div role={error ? "alert" : "status"} className="rounded-lg border border-border p-4 text-sm text-muted-foreground">{error ? "Unable to verify location access. Refresh or contact your administrator." : ready ? "No authorized locations. Contact your administrator." : "Checking location access…"}</div>;
  return <div key={locationId}>{children}</div>;
}
