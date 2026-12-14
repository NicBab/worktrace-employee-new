"use client";
import type { ReactNode } from "react";
import { RequireEmployeeSession } from "@/features/auth/components/RequireEmployeeSession";
import { MobileFieldShell } from "@/features/employee-portal/components/MobileFieldShell";
export default function Layout({children}:{children:ReactNode}) {return <RequireEmployeeSession>{()=> <MobileFieldShell>{children}</MobileFieldShell>}</RequireEmployeeSession>;}
