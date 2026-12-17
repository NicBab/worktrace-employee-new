"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Building2,
  MapPin,
  Check,
  ChevronsUpDown,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";
import Link from "next/link";
import { useLogoutMutation } from "@/store/api/authApi";
import { useAppDispatch } from "@/store/hooks";
import { baseApi } from "@/store/api/baseApi";
import type { AuthenticationResult } from "@/features/auth/auth.types";

type DropdownState = "open" | "closed" | "closed-restore-focus";

export function PortalDropdown({
  label,
  subtitle,
  heading,
  kind = "account",
  children,
}: {
  label: string;
  subtitle: string;
  heading: string;
  kind?: "account" | "location";
  children: (close: () => void) => ReactNode;
}) {
  const [menuState, setMenuState] =
    useState<DropdownState>("closed");

  const open = menuState === "open";

  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (menuState === "closed-restore-focus") {
      trigger.current?.focus();
    }
  }, [menuState]);

  useEffect(() => {
    if (!open) return;

    const outside = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        setMenuState("closed");
      }
    };

    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState("closed-restore-focus");
      }
    };

    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const closeMenu = () => {
    setMenuState("closed-restore-focus");
  };

  const toggleMenu = () => {
    setMenuState((current) =>
      current === "open" ? "closed" : "open",
    );
  };

  const Icon = kind === "location" ? MapPin : Building2;

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        ref={trigger}
        type="button"
        aria-label={heading}
        aria-expanded={open}
        onClick={toggleMenu}
        className="flex max-w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-accent"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>

        <span className="min-w-0">
          <span className="block max-w-36 truncate text-sm font-medium">
            {label}
          </span>

          <span className="block truncate text-xs text-muted-foreground">
            {subtitle}
          </span>
        </span>

        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover text-popover-foreground shadow-xl">
          <p className="px-4 pb-1 pt-3 text-xs font-semibold text-muted-foreground">
            {heading}
          </p>

          {children(closeMenu)}
        </div>
      )}
    </div>
  );
}

export function PortalOption({
  label,
  subtitle,
  selected,
  onClick,
  kind = "account",
}: {
  label: string;
  subtitle: string;
  selected: boolean;
  onClick: () => void;
  kind?: "account" | "location";
}) {
  const Icon = kind === "location" ? MapPin : Building2;

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-accent"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground">
        <Icon className="size-5" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">
          {label}
        </span>

        <span className="block truncate text-xs text-muted-foreground">
          {subtitle}
        </span>
      </span>

      {selected && (
        <Check className="size-4 shrink-0 text-primary" />
      )}
    </button>
  );
}

export function PortalUserMenu({
  user,
  role,
  profileHref,
}: {
  user: AuthenticationResult["user"];
  role: string;
  profileHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const [logout, { isLoading }] = useLogoutMutation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!open) return;

    const outside = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };

    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  async function signOut() {
    setError(false);

    try {
      await logout().unwrap();
      dispatch(baseApi.util.resetApiState());
      window.location.replace("/login");
    } catch {
      setError(true);
    }
  }

  const name = `${user.firstName} ${user.lastName}`;

  const initials = (
    user.firstName.slice(0, 1) +
    user.lastName.slice(0, 1)
  ).toUpperCase();

  const avatar = (
    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/10 text-xs font-medium text-primary">
      {initials}
    </span>
  );

  return (
    <div ref={ref} className="relative ml-auto shrink-0">
      <button
        ref={trigger}
        type="button"
        aria-label="User account"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-accent"
      >
        {avatar}

        <span className="hidden min-w-0 sm:block">
          <span className="block max-w-36 truncate text-sm font-medium">
            {name}
          </span>

          <span className="block text-xs capitalize text-muted-foreground">
            {role.toLowerCase().replaceAll("_", " ")}
          </span>
        </span>

        <ChevronDown className="size-4 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover text-popover-foreground shadow-xl">
          <div className="flex items-center gap-3 border-b border-border p-4">
            {avatar}

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {name}
              </p>

              <p className="truncate text-xs text-muted-foreground">
                {user.email}
              </p>
            </div>
          </div>

          {profileHref && (
            <div className="p-2">
              <Link
                href={profileHref}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-accent"
              >
                <User className="size-4" />
                Profile
              </Link>
            </div>
          )}

          <div className="border-t border-border p-2">
            <button
              type="button"
              disabled={isLoading}
              onClick={signOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-destructive hover:bg-destructive/10"
            >
              <LogOut className="size-4" />

              {isLoading ? "Signing out…" : "Log out"}
            </button>

            {error && (
              <p
                role="alert"
                className="px-3 text-xs text-destructive"
              >
                Unable to sign out. Try again.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}