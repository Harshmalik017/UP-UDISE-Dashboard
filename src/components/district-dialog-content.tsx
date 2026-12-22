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

  return (
    <DistrictDialog open={selected !== undefined}>
      {valid ? (
        <Factsheet
          area={selected}
          query={reportQuery}
          embedded
          dashboardPath={dashboardPath}
          dashboardParams={dashboardParams}
        />
      ) : selected !== undefined ? (
        <p className="notice" role="alert">
          The selected district is not available.
        </p>
      ) : null}
    </DistrictDialog>
  );
}
