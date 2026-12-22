import { memoizeByKey } from "@/lib/memo";
import {
  areaNames,
  loadHighlights,
  loadManifest,
  loadPartition,
  reportRows,
} from "@/lib/dashboard-data";
import { omissionStatements, TOPICS } from "@/lib/catalogue";
import type { Report } from "@/lib/dashboard-types";

function buildFactsheetReport(area: string): Report {
  const manifest = loadManifest();
  const highlights = loadHighlights().areas[area] ?? [];
  const title = `${areaNames[area]} education factsheet`;
  const highlightedDomains = new Set(
    highlights.map((highlight) => highlight.domain),
  );
  const pgi = loadPartition(area === "up" ? "WB-IN-T35" : "WB-UP-T35");
  if (pgi.observations.some((row) => row.geography.id === area)) {
    highlightedDomains.add("pgi");
  }
  const missing = TOPICS.filter(([slug]) => !highlightedDomains.has(slug)).map(
    ([slug, label]) =>
      `${label}: no comparable source observation at ${area === "up" ? "state" : "district"} grain for the documented default indicator (${manifest.default_tables[slug]}).`,
  );

  const sections = manifest.tables
    .filter(
      (table) =>
        table.binding_count > 0 &&
        (area === "up" ? table.state_count > 0 : table.district_count > 0),
    )
    .map((table) => {
      const partition = loadPartition(table.table_id);
      return {
        rows: reportRows(
          partition.observations.filter((row) => row.geography.id === area),
          partition,
        ),
      };
    })
    .filter((section) => section.rows.length > 0);

  return {
    title,
    filters: `${areaNames[area]}; all published observations and categories; source-specific periods; UP and national report series kept separate`,
    rows: sections.flatMap((section) => section.rows),
    omissions: [
      ...manifest.limitations,
      ...missing,
      ...omissionStatements(manifest.omissions),
    ],
  };
}

export const loadFactsheetReport = memoizeByKey(buildFactsheetReport, 76);
