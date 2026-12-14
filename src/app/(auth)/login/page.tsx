import { AuthShell } from "@/features/auth/components/AuthShell";
import { LoginForm } from "@/features/auth/components/LoginForm";
export default function Page() {
 return <AuthShell title="Welcome back" subtitle="Sign in to your employee portal" footer="New employees must use the invitation sent by their administrator."><LoginForm /></AuthShell>;
}
