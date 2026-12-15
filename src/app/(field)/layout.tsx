"use client";
import { PortalLocationScope, PortalLocationContent } from "@/features/locations/PortalLocationScope";
import type { ReactNode } from "react";
import { RequireEmployeeSession } from "@/features/auth/components/RequireEmployeeSession";
import { MobileFieldShell } from "@/features/employee-portal/components/MobileFieldShell";
export default function Layout({children}:{children:ReactNode}) {return <RequireEmployeeSession>{session => { const member = session.memberships[0]; return member ? <PortalLocationScope scope={{ organizationId: member.organizationId, userId: session.user.id }}><MobileFieldShell session={session} role={member.role}><PortalLocationContent>{children}</PortalLocationContent></MobileFieldShell></PortalLocationScope> : <main>Employee access required.</main>; }}</RequireEmployeeSession>;}
