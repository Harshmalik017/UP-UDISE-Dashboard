import { Suspense } from "react";
import { EquityPlanningPage } from "@/components/equity-planning-page";
import { LoadingIndicator } from "@/components/loading-indicator";
import type { Query } from "@/lib/dashboard-types";

export const metadata = { title: "District-wise gaps | UP Education" };

export default function DistrictWiseGaps({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return (
    <Suspense
      fallback={<LoadingIndicator label="Loading district-wise gaps..." />}
    >
      <EquityPlanningPage searchParams={searchParams} view="district" />
    </Suspense>
  );
}
