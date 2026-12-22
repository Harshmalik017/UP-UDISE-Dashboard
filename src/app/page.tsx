import { EquityIntroduction } from "@/components/equity-plan-evidence";
import { EquityDistrictPlanning } from "@/components/equity-district-planning";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { districts } from "@/lib/dashboard-data";
import { loadEquityPlanningIndicators } from "@/lib/equity-bottom-ten";
import { districtProfile } from "@/lib/district-profile";

export const metadata = { title: "Equity planning | UP Education" };

export default function EquityPlanningPage() {
  const map = loadApprovedDistrictMap();
  return (
    <div className="stack equity-planning-page">
      <EquityIntroduction />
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
      </div>
    </div>
  );
}
