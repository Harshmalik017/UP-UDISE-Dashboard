import { loadPartition } from "./dashboard-data";
import { formatMeasuredValue } from "./catalogue";
import type { Observation } from "./dashboard-types";

export type SummaryStat = {
  id: string;
  title: string;
  period: string;
  value: string;
  substats: { label: string; value: string }[];
};

export type IndicatorKpi = {
  id: string;
  title: string;
  period: string;
  featured?: boolean;
  note?: string;
  pairs: { label: string; value: string }[];
};

function findObservation(
  tableId: string,
  bindingKey: string,
  areaId: string,
  dimensionFilter?: [string, string],
): Observation | undefined {
  const partition = loadPartition(tableId);
  return partition.observations.find(
    (row) =>
      row.provenance.binding_key === bindingKey &&
      row.geography.id === areaId &&
      (!dimensionFilter ||
        row.dimensions[dimensionFilter[0]] === dimensionFilter[1]),
  );
}

function formatMetric(row: Observation | undefined): string {
  if (!row) return "Not reported in source";
  if (row.value_status === "unresolved_marker")
    return `No data (${row.value ?? "blank"})`;
  return formatMeasuredValue(row.value, row.unit);
}

export function getSummaryMetrics(areaId: string): {
  stats: SummaryStat[];
  indicators: IndicatorKpi[];
} {
  const isState = areaId === "up";
  const schoolsTotal = findObservation("WB-UP-T1", "WB-UP!Tab-1!H", areaId);
  const schoolsGovt = findObservation("WB-UP-T2", "WB-UP!Tab-2!O", areaId);
  const schoolsPrimary = findObservation("WB-UP-T1", "WB-UP!Tab-1!D", areaId);

  const teachersTotal = findObservation("WB-UP-T9", "WB-UP!Tab-9!D", areaId);
  const teachersMale = findObservation("WB-UP-T9", "WB-UP!Tab-9!E", areaId);
  const teachersFemale = findObservation("WB-UP-T9", "WB-UP!Tab-9!F", areaId);

  const studentsTotal = findObservation("WB-UP-T16", "WB-UP!Tab-16!BH", areaId);
  const studentsBoys = findObservation("WB-UP-T16", "WB-UP!Tab-16!BF", areaId);
  const studentsGirls = findObservation("WB-UP-T16", "WB-UP!Tab-16!BG", areaId);

  const stats: SummaryStat[] = [
    {
      id: "schools",
      title: "Schools",
      period: schoolsTotal?.source_period ?? "2025-26",
      value: formatMetric(schoolsTotal),
      substats: [
        { label: "State Govt", value: formatMetric(schoolsGovt) },
        { label: "Primary", value: formatMetric(schoolsPrimary) },
      ],
    },
    {
      id: "teachers",
      title: "Teachers",
      period: teachersTotal?.source_period ?? "2025-26",
      value: formatMetric(teachersTotal),
      substats: [
        { label: "Male", value: formatMetric(teachersMale) },
        { label: "Female", value: formatMetric(teachersFemale) },
      ],
    },
    {
      id: "students",
      title: "Students",
      period: studentsTotal?.source_period ?? "2025-26",
      value: formatMetric(studentsTotal),
      substats: [
        { label: "Boys", value: formatMetric(studentsBoys) },
        { label: "Girls", value: formatMetric(studentsGirls) },
      ],
    },
  ];

  const gerUpper = isState
    ? findObservation("WB-UP-T25", "WB-UP!Tab-25!G", "up")
    : undefined;
  const gerSec = isState
    ? findObservation("WB-UP-T25", "WB-UP!Tab-25!M", "up")
    : undefined;

  const dropoutUpper = findObservation("WB-UP-T30", "WB-UP!Tab-30!X", areaId);
  const dropoutSec = findObservation("WB-UP-T30", "WB-UP!Tab-30!BH", areaId);

  const transitionUpper = findObservation(
    "WB-UP-T31",
    "WB-UP!Tab-31!F",
    areaId,
  );
  const transitionSec = findObservation("WB-UP-T31", "WB-UP!Tab-31!X", areaId);

  const ptrPrimary = findObservation("WB-UP-T14", "WB-UP!Tab-14!F", areaId);
  const ptrUpper = findObservation("WB-UP-T14", "WB-UP!Tab-14!G", areaId);

  const waterPct = findObservation("WB-UP-T3", "WB-UP!Tab-3!AZ", areaId, [
    "Magagement [A]",
    "All Management",
  ]);
  const electricityPct = findObservation("WB-UP-T3", "WB-UP!Tab-3!BH", areaId, [
    "Magagement [A]",
    "All Management",
  ]);

  const indicators: IndicatorKpi[] = [
    {
      id: "ger",
      title: "Gross Enrolment Ratio",
      period: "2025-26",
      featured: isState,
      note: isState
        ? "State-level indicator (All Social Groups)"
        : "Reported at Uttar Pradesh state level only in source",
      pairs: isState
        ? [
            { label: "Upper Primary", value: formatMetric(gerUpper) },
            { label: "Secondary", value: formatMetric(gerSec) },
          ]
        : [{ label: "District availability", value: "State-only" }],
    },
    {
      id: "dropout",
      title: "Dropout Rate",
      period: dropoutUpper?.source_period ?? "2025-26",
      pairs: [
        { label: "Upper Primary", value: formatMetric(dropoutUpper) },
        { label: "Secondary", value: formatMetric(dropoutSec) },
      ],
    },
    {
      id: "transition",
      title: "Transition Rate",
      period: transitionUpper?.source_period ?? "2025-26",
      pairs: [
        {
          label: "Primary to Upper Primary",
          value: formatMetric(transitionUpper),
        },
        {
          label: "Upper Primary to Secondary",
          value: formatMetric(transitionSec),
        },
      ],
    },
    {
      id: "ptr",
      title: "Pupil-Teacher Ratio",
      period: ptrPrimary?.source_period ?? "2025-26",
      note: "All management (Tab-14; Tab-13 excludes pre-primary)",
      pairs: [
        { label: "Primary (1-5)", value: formatMetric(ptrPrimary) },
        { label: "Upper Primary (6-8)", value: formatMetric(ptrUpper) },
      ],
    },
    {
      id: "water",
      title: "Functional Drinking Water",
      period: waterPct?.source_period ?? "2025-26",
      pairs: [{ label: "All Schools", value: formatMetric(waterPct) }],
    },
    {
      id: "electricity",
      title: "Electricity Connection",
      period: electricityPct?.source_period ?? "2025-26",
      pairs: [{ label: "All Schools", value: formatMetric(electricityPct) }],
    },
  ];

  return { stats, indicators };
}
