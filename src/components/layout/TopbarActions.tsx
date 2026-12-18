"use client";
import { RevisionNotifications } from "@/features/notifications/components/RevisionNotifications";
import { useEmployeeRevisions } from "@/features/notifications/hooks/useEmployeeRevisions";
import { useRef } from "react";
import { Sun, Moon, Bell, X } from "lucide-react";

import { useTheme } from "@/hooks/useTheme";
import { setAppearance } from "@/lib/appearance";

export function TopbarActions() {
  const revisions = useEmployeeRevisions();
  const light = useTheme();
  const drawer = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={() => {
          setAppearance({ theme: light ? "dark" : "light" });
        }}
        className="ml-auto grid size-10 shrink-0 place-items-center rounded-md hover:bg-accent"
      >
        {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
      </button>
      <button
        type="button"
        aria-label="Notifications"
        onClick={() => drawer.current?.showModal()}
        className="relative grid size-10 shrink-0 place-items-center rounded-md hover:bg-accent"
      >
        <Bell className="size-4" />
        {revisions.length > 0 && (
          <span className="absolute right-1 top-1 rounded-full bg-primary px-1 text-[10px] text-primary-foreground">
            {revisions.length}
          </span>
        )}
      </button>
      <dialog
        ref={drawer}
        aria-label="Notifications"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (e.clientX < r.left) e.currentTarget.close();
          }
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md border-l border-border bg-popover p-0 text-popover-foreground backdrop:bg-black/80"
      >
        <div className="flex h-full flex-col">
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold">Notifications</h2>
            <button
              type="button"
              aria-label="Close notifications"
              onClick={() => drawer.current?.close()}
            >
              <X className="size-4" />
            </button>
          </header>
          <div className="overflow-y-auto">
            <RevisionNotifications onOpen={() => drawer.current?.close()} />
          </div>
        </div>
      </dialog>
    </>
  );
}
