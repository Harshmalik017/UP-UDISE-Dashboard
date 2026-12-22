import { redirect } from "next/navigation";
import type { Query } from "@/lib/dashboard-types";

export default async function LegacyEquityPlanning({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    for (const item of value === undefined
      ? []
      : Array.isArray(value)
        ? value
        : [value]) {
      params.append(key, item);
    }
  }
  const suffix = params.toString();
  redirect(`/district-wise-gaps${suffix ? `?${suffix}` : ""}`);
}
