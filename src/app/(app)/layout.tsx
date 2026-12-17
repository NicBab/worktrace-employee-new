"use client";
import type { ReactNode } from "react";
import { RequireEmployeeSession } from "@/features/auth/components/RequireEmployeeSession";
import { EmployeePortalShell } from "@/components/layout/EmployeePortalShell";
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RequireEmployeeSession>
      {(session) => (
        <EmployeePortalShell session={session}>{children}</EmployeePortalShell>
      )}
    </RequireEmployeeSession>
  );
}
