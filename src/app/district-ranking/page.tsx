import { Suspense } from "react";
import { EquityPlanningPage } from "@/components/equity-planning-page";
import { LoadingIndicator } from "@/components/loading-indicator";
import type { Query } from "@/lib/dashboard-types";

export const metadata = { title: "District Ranking | UP Education" };

export default function DistrictRanking({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return (
    <Suspense
      fallback={<LoadingIndicator label="Loading district ranking..." />}
    >
      <EquityPlanningPage searchParams={searchParams} view="indicator" />
    </Suspense>
  );
}
