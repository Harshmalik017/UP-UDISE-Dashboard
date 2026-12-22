import { EquityPlanningPage } from "@/components/equity-planning-page";
import type { Query } from "@/lib/dashboard-types";

export const metadata = { title: "Indicator-wise Bottom 15 | UP Education" };

export default function IndicatorWise({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return <EquityPlanningPage searchParams={searchParams} view="indicator" />;
}
