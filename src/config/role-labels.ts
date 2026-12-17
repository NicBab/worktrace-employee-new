import type { MembershipRole } from "@/features/auth/auth.types";
export const roleLabels: Record<MembershipRole, string> = {
  OWNER: "Owner",
  ADMIN: "Administrator",
  MANAGER: "Project Manager",
  ACCOUNTING: "Accounting",
  SUPERVISOR: "Supervisor",
  EMPLOYEE: "Employee",
  VIEWER: "Viewer",
};
