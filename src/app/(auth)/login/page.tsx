import { AuthShell } from "@/features/auth/components/AuthShell";
import { LoginForm } from "@/features/auth/components/LoginForm";
export default async function Page({ searchParams }: { searchParams: Promise<{ googleError?: string | string[]; mfa?: string | string[] }> }) {
  const { googleError, mfa } = await searchParams;
  return <AuthShell title="Sign in" subtitle="Sign in to your Worktrace employee portal"><LoginForm initialMfa={mfa === "enrollment" ? "ENROLLMENT" : mfa === "sign-in" ? "SIGN_IN" : undefined} googleError={typeof googleError === "string" ? googleError : undefined} /></AuthShell>;
}
