import { EquityDistrictPlanning } from "@/components/equity-district-planning";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { districts } from "@/lib/dashboard-data";
import { loadEquityPlanningIndicators } from "@/lib/equity-bottom-ten";
import { districtProfile } from "@/lib/district-profile";
import { DistrictDialogContent } from "@/components/district-dialog-content";
import type { Query } from "@/lib/dashboard-types";

export async function EquityPlanningPage({
  searchParams,
  view,
}: {
  searchParams: Promise<Query>;
  view: "district" | "indicator";
}) {
  const map = loadApprovedDistrictMap();
  const query = await searchParams;
  return (
    <div className="stack equity-planning-page">
      <h1
        id="equity-top"
        className={view === "district" ? "sr-only" : "equity-page-title"}
        tabIndex={-1}
      >
        {view === "district" ? (
          "District-wise gaps"
        ) : (
          <>
            Indicator-Wise <span className="nav-bottom-pill">(Bottom-15)</span>
          </>
        )}
      </h1>
      <div className="equity-dashboard-layout">
        <div className="stack equity-dashboard-content">
          <noscript>
            <p className="notice">
              Parameter and indicator switching require JavaScript. The focus
              lists and initial indicator tables remain available.
            </p>
          </noscript>
          <section
            id="district-overview"
            className="stack equity-page-section"
            aria-label="District indicators and equity parameters"
          >
            <EquityDistrictPlanning
              view={view}
              districts={districts}
              map={map}
              indicators={loadEquityPlanningIndicators()}
              aspirationalIds={districts
                .filter(
                  ({ district_id }) =>
                    districtProfile(district_id).aspirational,
                )
                .map(({ district_id }) => district_id)}
            />
          </section>
        </div>
        <DistrictDialogContent
          query={query}
          dashboardPath={
            view === "district" ? "/district-wise-gaps" : "/indicator-wise"
          }
        />
      </div>
    </div>
  );
}
