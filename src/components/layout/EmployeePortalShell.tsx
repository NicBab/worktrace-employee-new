"use client";
import { PortalLocationScope } from "@/providers/PortalLocationProvider";
import { PortalLocationSelector } from "@/features/locations/components/PortalLocationSelector";
import { PortalLocationContent } from "@/features/locations/components/PortalLocationContent";
import Link from "next/link";
import { WorkspaceFrame } from "@/components/layout/WorkspaceFrame";
import { PortalSidebar } from "@/components/layout/PortalSidebar";
import { Logo } from "@/components/ui/Logo";
import { TopbarActions } from "@/components/layout/TopbarActions";
import { usePathname } from "next/navigation";
import {
  HardHat,
  UserRound,
  Home,
  ClipboardList,
  FileText,
  FolderOpen,
  Wallet,
  Wrench,
  Clock,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Settings,
  Building2,
  ChevronsUpDown,
  Check,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLogoutMutation } from "@/store/api/authApi";
import { useAppDispatch } from "@/store/hooks";
import { baseApi } from "@/store/api/baseApi";
import { clearWorkspace } from "@/store/slices/workspaceSlice";
import type { AuthenticationResult } from "@/features/auth/auth.types";
import { useEmployeeWorkspace } from "@/features/auth/hooks/useEmployeeWorkspace";
const navigation = [
  { label: "Home", href: "/employee", icon: Home },
  { label: "My Work", href: "/employee/work", icon: ClipboardList },
  { label: "Reports", href: "/employee/reports", icon: FileText },
  { label: "Documents", href: "/employee/documents", icon: FolderOpen },
  { label: "Expenses", href: "/employee/expenses", icon: Wallet },
  { label: "Tools", href: "/employee/tools", icon: Wrench },
  { label: "Time & Pay", href: "/employee/pay", icon: Clock },
  { label: "Profile", href: "/employee/profile", icon: UserRound },
  { label: "Field Workspace", href: "/mobile", icon: HardHat },
];
export function EmployeePortalShell({
  session,
  children,
}: {
  session: AuthenticationResult;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const workspaceRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!workspaceRef.current?.contains(e.target as Node))
        setWorkspaceOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWorkspaceOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const userMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!userMenuOpen) return;
    const outside = (event: PointerEvent) => {
      if (!userMenuRef.current?.contains(event.target as Node))
        setUserMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setUserMenuOpen(false);
        userMenuRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [userMenuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  const { member, memberships, selectOrganization } =
    useEmployeeWorkspace(session);
  const [logout, { isLoading }] = useLogoutMutation();
  const dispatch = useAppDispatch();
  const [logoutError, setLogoutError] = useState(false);
  async function signOut() {
    setLogoutError(false);
    try {
      await logout().unwrap();
      dispatch(clearWorkspace());
      dispatch(baseApi.util.resetApiState());
      window.location.replace("/login");
    } catch {
      setLogoutError(true);
    }
  }
  if (!member)
    return (
      <main className="p-8">
        Employee portal access required.{" "}
        <Link href="/login">Return to sign in</Link>
      </main>
    );
  return (
    <PortalLocationScope
      scope={{ organizationId: member.organizationId, userId: session.user.id }}
    >
<<<<<<< HEAD
      <WorkspaceFrame
        sidebar={
          <PortalSidebar label="Employee portal">
            {navigation.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`group flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium ${pathname === href ? "bg-primary/10 text-primary" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}
=======
      <div className="min-h-dvh bg-background lg:flex lg:h-dvh lg:flex-col lg:overflow-hidden">
        <header className="sticky top-0 z-30 border-b border-border bg-background lg:shrink-0">
          <div className="flex min-h-14 w-full flex-wrap items-center gap-2 px-3 lg:pl-0 lg:pr-4">
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-accent lg:hidden"
            >
              {menuOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </button>
            <div className="flex h-14 shrink-0 items-center lg:w-60 lg:border-r lg:border-sidebar-border lg:bg-sidebar lg:pl-3">
              <Logo />
            </div>
            <div className="flex min-w-0 items-center gap-2 order-last w-full px-0 py-1 md:order-none md:w-auto lg:pl-3">
              <div
                ref={workspaceRef}
                className="relative min-w-0 md:border-r md:border-border md:pr-3"
>>>>>>> 67e75829043c1c6498a826e11d82f354c6c25fff
              >
                <Icon className="size-4 shrink-0" />
                <span className="flex-1 truncate">{label}</span>
              </Link>
            ))}
          </PortalSidebar>
        }
        topbar={
          <header className="sticky top-0 z-30 shrink-0 border-b border-border bg-background lg:h-14">
            <div className="flex min-h-14 w-full flex-wrap items-center gap-2 px-3 lg:h-full lg:min-h-0 lg:flex-nowrap lg:px-4">
              <button
                type="button"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-accent lg:hidden"
              >
                {menuOpen ? (
                  <X className="size-4" />
                ) : (
                  <Menu className="size-4" />
                )}
              </button>
              <div className="flex h-14 shrink-0 items-center lg:hidden">
                <Logo />
              </div>
              <div className="flex min-w-0 items-center gap-2 order-last w-full px-0 py-1 md:order-none md:w-auto lg:py-0">
                <div
                  ref={workspaceRef}
                  className="relative min-w-0 md:border-r md:border-border md:pr-3"
                >
                  <button
                    type="button"
                    aria-label="Organization"
                    aria-expanded={workspaceOpen}
                    onClick={() => setWorkspaceOpen((v) => !v)}
                    className="flex min-w-0 items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Building2 className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block max-w-[20vw] truncate md:max-w-40 text-sm font-medium">
                        {member.organization.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        Organization
                      </span>
                    </span>
                    <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
                  </button>
                  {workspaceOpen && (
                    <div className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-border bg-popover p-2 text-sm shadow-xl">
                      <p className="px-2 pb-1 pt-1 text-xs font-semibold text-muted-foreground">
                        Your organizations
                      </p>
                      {memberships.map((option) => (
                        <button
                          type="button"
                          key={option.id}
                          onClick={() => {
                            selectOrganization(option.organizationId);
                            setWorkspaceOpen(false);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg p-2 text-left hover:bg-accent"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground">
                            <Building2 className="size-5" />
                          </span>
                          <span className="min-w-0 flex-1 truncate">
                            {option.organization.name}
                          </span>
                          {member.organizationId === option.organizationId && (
                            <Check className="size-4 text-primary" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <PortalLocationSelector />
              </div>
              <div className="ml-auto flex items-center gap-2">
                <TopbarActions />
                <div className="mx-1 h-6 w-px bg-border" />
                <div ref={userMenuRef} className="relative shrink-0">
                  <button
                    type="button"
                    aria-label="User menu"
                    aria-expanded={userMenuOpen}
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary text-xs uppercase">
                      {session.user.firstName?.[0]}
                      {session.user.lastName?.[0]}
                    </span>
                    <span className="hidden sm:block">
                      <span className="block max-w-36 truncate text-sm font-medium">
                        {session.user.firstName} {session.user.lastName}
                      </span>
                      <span className="block text-xs capitalize text-muted-foreground">
                        {member.role.toLowerCase().replace(/_/g, " ")}
                      </span>
                    </span>
                    <ChevronDown className="size-4 text-muted-foreground" />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-border bg-popover text-popover-foreground shadow-xl">
                      <div className="flex items-center gap-3 border-b border-border p-4">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary text-xs uppercase">
                          {session.user.firstName?.[0]}
                          {session.user.lastName?.[0]}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {session.user.firstName} {session.user.lastName}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {session.user.email}
                          </p>
                        </div>
                      </div>
                      <div className="p-2">
                        <Link
                          href="/account/settings"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-accent"
                        >
                          <Settings className="size-4" />
                          Settings
                        </Link>
                        <Link
                          href="/account/security"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-accent"
                        >
                          <ShieldCheck className="size-4" />
                          Account security
                        </Link>
                      </div>
                      <div className="border-t border-border p-2">
                        <button
                          type="button"
                          disabled={isLoading}
                          onClick={signOut}
                          className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-destructive hover:bg-accent disabled:opacity-50"
                        >
                          <LogOut className="size-4" />
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>
        }
        mobileNavigation={
          menuOpen && (
            <div className="fixed inset-0 z-40 flex lg:hidden">
              <aside className="flex h-dvh w-60 max-w-[85vw] shrink-0 flex-col overflow-y-auto border-r border-border bg-background p-3">
                <div className="mb-4 flex items-center justify-between px-2">
                  <span className="text-sm font-semibold">Employee Portal</span>
                  <button
                    type="button"
                    aria-label="Close navigation"
                    onClick={() => setMenuOpen(false)}
                    className="cursor-pointer rounded-md p-2 hover:bg-accent"
                  >
<<<<<<< HEAD
                    <X className="size-4" />
                  </button>
                </div>
                <nav
                  aria-label="Employee portal mobile navigation"
                  className="flex flex-col gap-1"
=======
                    <Icon className="size-4 shrink-0" />
                    {label}
                  </Link>
                ))}
              </nav>
            </aside>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMenuOpen(false)}
              className="flex-1 bg-black/50"
            />
          </div>
        )}
        <div className="grid w-full gap-5 px-4 py-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-0 lg:p-0">
          <nav
            aria-label="Employee portal"
            className="hidden lg:block lg:min-h-0 lg:overflow-y-auto lg:border-r lg:border-sidebar-border lg:bg-sidebar lg:px-2 lg:py-3"
          >
            <div className="flex gap-1 overflow-x-auto lg:flex-col">
              {navigation.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm ${pathname === href ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}
>>>>>>> 67e75829043c1c6498a826e11d82f354c6c25fff
                >
                  {navigation.map(({ label, href, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={pathname === href ? "page" : undefined}
                      className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium ${pathname === href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}
                    >
                      <Icon className="size-4 shrink-0" />
                      {label}
                    </Link>
                  ))}
                </nav>
              </aside>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMenuOpen(false)}
                className="flex-1 bg-black/50"
              />
            </div>
<<<<<<< HEAD
          )
        }
        notice={
          logoutError && (
            <p role="alert" className="p-3 text-destructive">
              Unable to sign out. Try again.
            </p>
          )
        }
        contentClassName="wt-animate-in"
      >
        <PortalLocationContent>{children}</PortalLocationContent>
      </WorkspaceFrame>
=======
          </nav>
          <main className="min-w-0 wt-animate-in lg:min-h-0 lg:overflow-y-auto lg:px-8 lg:py-6">
            <PortalLocationContent>{children}</PortalLocationContent>
          </main>
        </div>
      </div>
>>>>>>> 67e75829043c1c6498a826e11d82f354c6c25fff
    </PortalLocationScope>
  );
}
