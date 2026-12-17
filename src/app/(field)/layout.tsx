"use client";
import { PortalLocationScope } from "@/providers/PortalLocationProvider";
import { PortalLocationContent } from "@/features/locations/components/PortalLocationContent";
import type { ReactNode } from "react";
import { RequireEmployeeSession } from "@/features/auth/components/RequireEmployeeSession";
import { MobileFieldShell } from "@/components/layout/MobileFieldShell";
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RequireEmployeeSession>
      {(session) => {
        const member = session.memberships[0];
        return member ? (
          <PortalLocationScope
            scope={{
              organizationId: member.organizationId,
              userId: session.user.id,
            }}
          >
            <MobileFieldShell session={session} role={member.role}>
              <PortalLocationContent>{children}</PortalLocationContent>
            </MobileFieldShell>
          </PortalLocationScope>
        ) : (
          <main>Employee access required.</main>
        );
      }}
    </RequireEmployeeSession>
  );
}
