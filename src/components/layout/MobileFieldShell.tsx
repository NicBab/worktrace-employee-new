"use client";
import { PortalLocationSelector } from "@/features/locations/components/PortalLocationSelector";
import { PortalUserMenu } from "@/components/layout/PortalUserMenu";
import type { AuthenticationResult } from "@/features/auth/auth.types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Briefcase,
  ScanLine,
  FileText,
  MoreHorizontal,
} from "lucide-react";
import type { ReactNode } from "react";
const nav = [
  { href: "/mobile", label: "Home", icon: Home },
  { href: "/mobile/jobs", label: "Jobs", icon: Briefcase },
  { href: "/mobile/scan", label: "Scan", icon: ScanLine },
  { href: "/mobile/reports", label: "Reports", icon: FileText },
  { href: "/mobile/more", label: "More", icon: MoreHorizontal },
];
export function MobileFieldShell({
  children,
  session,
  role,
}: {
  children: ReactNode;
  session: AuthenticationResult;
  role: string;
}) {
  const path = usePathname();
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <div className="text-sm font-semibold">
          WorkTrace <span className="text-xs text-muted-foreground">FIELD</span>
        </div>
        <Link href="/employee" className="text-xs text-primary">
          Employee portal
        </Link>
        <PortalUserMenu user={session.user} role={role} />
      </header>
      <PortalLocationSelector />
      <main className="flex-1 p-4 pb-24">{children}</main>
      <nav
        aria-label="Field navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-border bg-card"
      >
        {nav.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-1 flex-col items-center justify-center gap-1 ${active ? "text-primary" : "text-muted-foreground"}`}
            >
              <Icon className="size-5" />
              <span className="text-xs">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
