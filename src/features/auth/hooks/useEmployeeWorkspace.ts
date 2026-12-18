"use client";
import type { AuthenticationResult } from "@/features/auth/auth.types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveOrganization } from "@/store/slices/workspaceSlice";

export function useEmployeeWorkspace(
  session: AuthenticationResult | undefined,
) {
  const activeId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const dispatch = useAppDispatch();

  const initial = session?.memberships[0];
  const memberships =
    initial && ["EMPLOYEE", "SUPERVISOR"].includes(initial.role)
      ? (session?.memberships ?? []).filter((membership) =>
          ["EMPLOYEE", "SUPERVISOR"].includes(membership.role),
        )
      : initial
        ? [initial]
        : [];

  const member =
    memberships.find((membership) => membership.organizationId === activeId) ??
    memberships[0];
  function selectOrganization(id: string) {
    const next = memberships.find(
      (membership) => membership.organizationId === id,
    );
    if (next)
      dispatch(
        setActiveOrganization({
          id: next.organizationId,
          name: next.organization.name,
        }),
      );
  }
  return { member, memberships, selectOrganization };
}
