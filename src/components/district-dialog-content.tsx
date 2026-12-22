import type { ReactNode } from "react";
import { Factsheet } from "./factsheet";
import { DistrictDialog } from "./district-dialog";
import { districts } from "@/lib/dashboard-data";
import type { Query } from "@/lib/dashboard-types";
import { districtReportKeys } from "@/lib/district-dialog-query";

export function DistrictDialogContent({
  query,
  dashboardPath,
}: {
  query: Query;
  dashboardPath: string;
}) {
  const selected = query.district;
  const valid =
    typeof selected === "string" &&
    districts.some(({ district_id }) => district_id === selected);
  const reportQuery: Query = {};
  const dashboardParams: [string, string][] = [];
  for (const [key, value] of Object.entries(query)) {
    if (districtReportKeys.some((reportKey) => reportKey === key)) {
      reportQuery[key] = value;
    } else if (value !== undefined) {
      for (const item of Array.isArray(value) ? value : [value]) {
        dashboardParams.push([key, item]);
      }
    }
  }

  let content: ReactNode = null;
  if (valid) {
    content = renderFactsheetSafely({
      selected,
      reportQuery,
      dashboardPath,
      dashboardParams,
    });
  } else if (selected !== undefined) {
    content = (
      <p className="notice" role="alert">
        The selected district is not available.
      </p>
    );
  }

  return (
    <DistrictDialog open={selected !== undefined}>{content}</DistrictDialog>
  );
}

function renderFactsheetSafely({
  selected,
  reportQuery,
  dashboardPath,
  dashboardParams,
}: {
  selected: string;
  reportQuery: Query;
  dashboardPath: string;
  dashboardParams: [string, string][];
}) {
  try {
    return Factsheet({
      area: selected,
      query: reportQuery,
      embedded: true,
      dashboardPath,
      dashboardParams,
    });
  } catch (error) {
    console.error("District factsheet failed", selected, error);
    return (
      <section className="district-dialog-error" role="alert">
        <h2>Unable to load district factsheet</h2>
        <p>
          This district view could not be verified or loaded. No substitute
          values are shown.
        </p>
        <p className="district-dialog-error-id">
          District: <strong>{selected}</strong>
        </p>
        <p>Try a different district or reload the page.</p>
      </section>
    );
  }
}
