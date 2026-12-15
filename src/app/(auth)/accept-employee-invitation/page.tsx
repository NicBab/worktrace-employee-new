import { redirect } from "next/navigation";
export const metadata = { referrer: "no-referrer" };
export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const url = new URL("/accept-employee-invitation", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001");
  if (typeof token === "string") url.searchParams.set("token", token);
  redirect(url.toString());
}
