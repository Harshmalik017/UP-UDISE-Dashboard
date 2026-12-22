import {
  areaNames,
  loadHighlights,
  loadManifest,
  loadPartition,
  reportRows,
} from "@/lib/dashboard-data";
import { omissionStatements, TOPICS } from "@/lib/catalogue";
import type { Query } from "@/lib/dashboard-types";
import { ExportControls } from "./export-controls";
import { SummaryBand } from "./summary-band";
import { InlineIndicators } from "./inline-indicators";
import { Landmark, MapPinned } from "lucide-react";
import {
  DistrictEquityHeader,
  DistrictEquityIndicators,
} from "./district-equity-factsheet";

export function Factsheet({
  area,
  query = {},
  embedded = false,
  dashboardPath,
  dashboardParams = [],
}: {
  area: string;
  query?: Query;
  embedded?: boolean;
  dashboardPath?: string;
  dashboardParams?: [string, string][];
}) {
  const TitleTag = embedded ? "h2" : "h1";
  const AreaIcon = area === "up" ? Landmark : MapPinned;
  const manifest = loadManifest();
  const highlights = loadHighlights().areas[area] ?? [];
  const title = `${areaNames[area]} education factsheet`;
  const highlightedDomains = new Set(
    highlights.map((highlight) => highlight.domain),
  );
  const pgi = loadPartition(area === "up" ? "WB-IN-T35" : "WB-UP-T35");
  if (pgi.observations.some((row) => row.geography.id === area))
    highlightedDomains.add("pgi");
  const missing = TOPICS.filter(([slug]) => !highlightedDomains.has(slug)).map(
    ([slug, label]) =>
      `${label}: no comparable source observation at ${area === "up" ? "state" : "district"} grain for the documented default indicator (${manifest.default_tables[slug]}).`,
  );
  const tab1 = loadPartition("WB-UP-T1");
  const sections = manifest.tables
    .filter(
      (table) =>
        table.binding_count > 0 &&
        (area === "up" ? table.state_count > 0 : table.district_count > 0),
    )
    .map((table) => {
      const partition = loadPartition(table.table_id);
      return {
        table,
        rows: reportRows(
          partition.observations.filter((row) => row.geography.id === area),
          partition,
        ),
      };
    })
    .filter((section) => section.rows.length > 0);
  const rows = sections.flatMap((section) => section.rows);
  const schoolRows = tab1.observations.filter(
    (row) => row.geography.id === area,
  );
  const report = {
    title,
    filters: `${areaNames[area]}; all published observations and categories; source-specific periods; UP and national report series kept separate`,
    rows,
    chart: {
      title: "All schools by education level",
      rows: reportRows(
        schoolRows.filter((row) =>
          [
            "IND-T1-ALL-MANAGEMENT-LEVEL-OF-SCHOOL-EDUCATION-PRIMARY",
            "IND-T1-ALL-MANAGEMENT-LEVEL-OF-SCHOOL-EDUCATION-UPPER-PRIMARY",
            "IND-T1-ALL-MANAGEMENT-LEVEL-OF-SCHOOL-EDUCATION-SECONDARY",
            "IND-T1-ALL-MANAGEMENT-LEVEL-OF-SCHOOL-EDUCATION-HIGHER-SECONDARY",
          ].includes(row.indicator_id),
        ),
        tab1,
      ),
    },
    omissions: [
      ...manifest.limitations,
      ...missing,
      ...omissionStatements(manifest.omissions),
    ],
  };

  const view = typeof query.view === "string" ? query.view : undefined;
  const requestedTopic =
    typeof query.topic === "string" ? query.topic : undefined;
  const activeTopic = TOPICS.some(([slug]) => slug === requestedTopic)
    ? requestedTopic!
    : "school-profile";
  const indicatorsQuery = view === "indicators" ? query : {};

  return (
    <div
      className={`stack${area !== "up" ? " equity-planning-page district-equity-page" : ""}${embedded ? " factsheet-in-dialog" : ""}`}
    >
      {area !== "up" && (
        <>
          <DistrictEquityHeader districtId={area} />
          <DistrictEquityIndicators districtId={area} />
        </>
      )}
      <header className="district-header-card">
        <div className="heading-actions">
          <div>
            {area === "up" ? (
              <TitleTag>
                <AreaIcon size={26} aria-hidden="true" /> {title}
              </TitleTag>
            ) : (
              <h2>Published source reports</h2>
            )}
          </div>
        </div>
        <ExportControls report={report} filename={`${area}-factsheet`} />
      </header>
      {area === "dist-lalitpur" && (
        <p className="notice">
          Enrolment for the Other schools management category is not reported
          for Lalitpur in the source. It is not zero.
        </p>
      )}
      <SummaryBand areaId={area} areaLabel={areaNames[area]} />
      <InlineIndicators
        activeTopic={activeTopic}
        query={indicatorsQuery}
        actionPath={area === "up" ? "/" : (dashboardPath ?? "/udise-plus")}
        lockedArea={area === "up" ? undefined : area}
        preservedParams={dashboardParams}
      />
    </div>
  );
}
