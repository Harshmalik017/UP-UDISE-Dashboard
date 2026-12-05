import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { TOPICS } from "@/lib/catalogue";
import { districts } from "@/lib/dashboard-data";
import type { Query } from "@/lib/dashboard-types";

async function RedirectContent({
  params,
  searchParams,
}: {
  params: Promise<{ topic: string }>;
  searchParams: Promise<Query>;
}) {
  const { topic } = await params;
  if (!TOPICS.some(([slug]) => slug === topic)) notFound();
  const query = await searchParams;
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      for (const item of value) sp.append(key, item);
    } else if (value !== undefined) {
      sp.set(key, value);
    }
  }
  sp.set("view", "indicators");
  sp.set("topic", topic);
  const targetDistrict =
    typeof query.area === "string" &&
    districts.some((district) => district.district_id === query.area)
      ? query.area
      : null;
  if (targetDistrict) {
    redirect(`/districts/${targetDistrict}?${sp.toString()}#indicators`);
  }
  redirect(`/?${sp.toString()}#indicators`);
  return null;
}

export default function AnalyticsPage({
  params,
  searchParams,
}: {
  params: Promise<{ topic: string }>;
  searchParams: Promise<Query>;
}) {
  return (
    <Suspense fallback={<p role="status">Redirecting...</p>}>
      <RedirectContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
