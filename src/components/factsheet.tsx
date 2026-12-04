import Link from "next/link";
import {
  areaNames,
  loadHighlights,
  loadManifest,
  loadPartition,
  reportRows,
} from "@/lib/dashboard-data";
import {
  indicatorLabel,
  sourceLabel,
  omissionStatements,
  TOPICS,
} from "@/lib/catalogue";
import { ExportControls } from "./export-controls";
import { IndicatorDialog } from "./indicator-dialog";
import { IndicatorTables } from "./data-display";
import { ArrowRight, Landmark, MapPinned } from "lucide-react";

export function Factsheet({
  area,
  embedded = false,
}: {
  area: string;
  embedded?: boolean;
}) {
  const TitleTag = embedded ? "h2" : "h1";
  const DetailTag = embedded ? "h4" : "h3";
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
  return (
    <div className="stack">
      <header>
        <p className="eyebrow">
          {area === "up" ? "State" : "District"} factsheet
        </p>
        <div className="heading-actions">
          <TitleTag>
            <AreaIcon size={26} aria-hidden="true" /> {title}
          </TitleTag>
          <ExportControls report={report} filename={`${area}-factsheet`} />
        </div>
      </header>
      {area === "dist-lalitpur" && (
        <p className="notice">
          Enrolment for the Other schools management category is not reported
          for Lalitpur in the source. It is not zero.
        </p>
      )}
      <section className="stack">
        <div className="indicator-grid">
          {TOPICS.map(([slug, label]) => {
            const topicSections = sections.filter(
              (section) => section.table.domain === slug,
            );
            if (!topicSections.length)
              return (
                <p className="notice" key={slug}>
                  {label}: no published data for {areaNames[area]}.
                </p>
              );
            const sources = [
              ...new Set(
                topicSections.flatMap(({ table }) =>
                  loadPartition(table.table_id).bindings.map((binding) =>
                    sourceLabel(binding.source_family),
                  ),
                ),
              ),
            ];
            return (
              <article className="panel stack" data-topic={slug} key={slug}>
                <DetailTag>{label}</DetailTag>
                <div className="indicator-actions">
                  <div className="source-pills" aria-label="Used data sources">
                    {sources.map((source) => (
                      <span className="source-pill" key={source}>
                        Used data source: {source}
                      </span>
                    ))}
                  </div>
                  <IndicatorDialog title={`${areaNames[area]} - ${label}`}>
                    <div className="stack">
                      {topicSections.map(({ table }) => (
                        <section key={table.table_id}>
                          <div className="heading-actions">
                            <DetailTag>{indicatorLabel(table)}</DetailTag>
                            <Link
                              className="control icon-button"
                              href={`/analytics/${table.domain}?table=${table.table_id}&area=${area}`}
                            >
                              <ArrowRight size={16} aria-hidden="true" />{" "}
                              Explore {indicatorLabel(table).toLowerCase()}
                            </Link>
                          </div>
                          <IndicatorTables
                            rows={loadPartition(
                              table.table_id,
                            ).observations.filter(
                              (row) => row.geography.id === area,
                            )}
                            bindings={loadPartition(table.table_id).bindings}
                            names={areaNames}
                          />
                        </section>
                      ))}
                    </div>
                  </IndicatorDialog>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
