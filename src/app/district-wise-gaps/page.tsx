import { EquityPlanningPage } from "@/components/equity-planning-page";
import type { Query } from "@/lib/dashboard-types";

export const metadata = { title: "District-wise gaps | UP Education" };

export default function DistrictWiseGaps({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return <EquityPlanningPage searchParams={searchParams} view="district" />;
}
