import { Suspense } from "react";
import { EquityPlanningPage } from "@/components/equity-planning-page";
import { LoadingIndicator } from "@/components/loading-indicator";
import type { Query } from "@/lib/dashboard-types";

export const metadata = { title: "Indicator-wise Bottom 15 | UP Education" };

export default function IndicatorWise({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return (
    <Suspense
      fallback={<LoadingIndicator label="Loading indicator-wise gaps..." />}
    >
      <EquityPlanningPage searchParams={searchParams} view="indicator" />
    </Suspense>
  );
}
