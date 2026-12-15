import { redirect } from "next/navigation";

export default async function Page({ searchParams }: {
  searchParams: Promise<{ googleError?: string | string[] }>;
}) {
  const { googleError } = await searchParams;
  const url = new URL("/login", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001");
  if (typeof googleError === "string") url.searchParams.set("googleError", googleError);
  redirect(url.toString());
}
