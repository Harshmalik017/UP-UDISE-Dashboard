import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Query } from "@/lib/dashboard-types";

async function RedirectContent({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      for (const item of value) sp.append(key, item);
    } else if (value !== undefined) {
      sp.set(key, value);
    }
  }
  sp.set("view", "comparison");
  redirect(`/?${sp.toString()}#comparison`);
  return null;
}

export default function ComparisonPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return (
    <Suspense fallback={<p role="status">Redirecting...</p>}>
      <RedirectContent searchParams={searchParams} />
    </Suspense>
  );
}
