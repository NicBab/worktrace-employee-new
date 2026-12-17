"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, ChevronsUpDown, Check } from "lucide-react";
import { usePortalLocation } from "@/providers/PortalLocationProvider";

export function PortalLocationSelector() {
  const { locations, locationId, ready, error, select, refresh } =
    usePortalLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const active = locations.find((l) => l.id === locationId);
  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        aria-label="Active location"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex min-w-0 items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          <MapPin className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block max-w-[20vw] truncate md:max-w-36 text-sm font-medium">
            {error
              ? "Unavailable"
              : (active?.name ?? (ready ? "No locations" : "Loading…"))}
          </span>
          <span className="block text-xs text-muted-foreground">Location</span>
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-border bg-popover shadow-xl">
          <p className="px-4 pb-1 pt-3 text-xs font-semibold text-muted-foreground">
            Locations
          </p>
          <div className="max-h-72 overflow-y-auto p-2">
            {ready &&
              !error &&
              locations.map((l) => (
                <button
                  type="button"
                  key={l.id}
                  onClick={() => {
                    select(l.id);
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-accent"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted/40">
                    <MapPin className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {l.name}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {l.code}
                      {l.isDefault ? " · Default" : ""}
                    </span>
                  </span>
                  {l.id === locationId && (
                    <Check className="size-4 text-primary" />
                  )}
                </button>
              ))}
          </div>
          <button
            type="button"
            onClick={refresh}
            className="w-full rounded-lg p-2 text-left text-xs text-primary hover:bg-accent"
          >
            Refresh locations
          </button>
        </div>
      )}
    </div>
  );
}
