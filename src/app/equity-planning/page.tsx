import {
  Backpack,
  BookOpen,
  Building2,
  CalendarClock,
  Coins,
  GraduationCap,
  Landmark,
  MapPinned,
  Mars,
  Receipt,
  FileText,
  Scale,
  School,
  Trees,
  TrendingUp,
  UserCheck,
  Users,
  Venus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { ExcelDownload } from "@/components/excel-download";
import { EquityAvailability } from "@/components/equity-availability";
import { EquityExplorer, type EquityLens } from "@/components/equity-explorer";
import { EquityPlanEvidence } from "@/components/equity-plan-evidence";
import {
  EquityIndicatorCard,
  type EquityBranch,
  type EquityTone,
} from "@/components/equity-indicator-card";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import {
  EQUITY_INDEX_TITLES,
  formatMeasuredValue,
  indicatorLabel,
  sourceLabel,
} from "@/lib/catalogue";
import {
  districts,
  loadManifest,
  loadPartition,
  reportRows,
} from "@/lib/dashboard-data";
import type {
  MapObservation,
  Observation,
  Report,
} from "@/lib/dashboard-types";
import { observationColumns } from "@/lib/observation-layout";

export const metadata = { title: "Equity planning | UP Education" };

type SeriesSpec = {
  table: number;
  column: string;
  allManagement?: true;
  workbook?: "WB-IN";
};

type BranchSpec = {
  title: string;
  Icon: LucideIcon;
  tone?: EquityTone;
  metrics: [label: string, column: string][];
};

type StateCardSpec = Omit<SeriesSpec, "column"> & {
  Icon: LucideIcon;
  tone: EquityTone;
  scope?: string;
  branches: BranchSpec[];
};

const genderIcons: Record<string, LucideIcon> = {
  Boys: Mars,
  Girls: Venus,
  Total: Users,
};

const byGender = (
  boys: string,
  girls: string,
  total: string,
): BranchSpec["metrics"] => [
  ["Boys", boys],
  ["Girls", girls],
  ["Total", total],
];

const access = "Access and inclusion";
const learning = "Learning";
const resources = "Teachers and facilities";

const lensSpecs: (SeriesSpec &
  Pick<EquityLens, "title" | "group" | "order">)[] = [
  {
    title: "Secondary dropout rate",
    group: "Progression",
    table: 30,
    column: "BH",
    order: "high",
  },
  {
    title: "Transition from Grade 8 to 9",
    group: "Progression",
    table: 31,
    column: "X",
    order: "low",
  },
  {
    title: "Grade 1 students without preschool experience (all schools)",
    group: access,
    table: 24,
    column: "AB",
    allManagement: true,
    order: "high",
  },
  {
    title:
      "Enrolment share of children with special needs (Grades 6–8, all schools)",
    group: access,
    table: 23,
    column: "AD",
    order: "name",
  },
  {
    title:
      "Enrolment share of children with special needs (pre-primary, state government schools)",
    group: access,
    table: 23,
    column: "U",
    order: "name",
  },
  {
    title: "Mathematics proficiency in Grade 3",
    group: learning,
    table: 44,
    column: "D",
    order: "low",
  },
  {
    title: "Mathematics proficiency in Grade 6",
    group: learning,
    table: 44,
    column: "F",
    order: "low",
  },
  {
    title: "Mathematics proficiency in Grade 9",
    group: learning,
    table: 44,
    column: "I",
    order: "low",
  },
  {
    title: "Pupil–teacher ratio in Grades 1–5 (all schools)",
    group: resources,
    table: 14,
    column: "F",
    order: "high",
  },
  {
    title: "Schools with functional drinking water (all schools)",
    group: resources,
    table: 3,
    column: "AZ",
    allManagement: true,
    order: "low",
  },
  {
    title: "Schools with electricity (all schools)",
    group: resources,
    table: 3,
    column: "BH",
    allManagement: true,
    order: "low",
  },
  {
    title: "District Performance Grading Index (PGI) grade",
    group: "District performance",
    table: 35,
    column: "G",
    order: "name",
  },
];

const levelBranches = (
  titles: [string, LucideIcon][],
  columns: [string, string, string][],
): BranchSpec[] =>
  titles.map(([title, Icon], index) => ({
    title,
    Icon,
    metrics: byGender(...columns[index]),
  }));

const inclusionCards: StateCardSpec[] = [
  {
    table: 25,
    Icon: TrendingUp,
    tone: "blue",
    scope: "All social groups",
    branches: levelBranches(
      [
        ["Primary (Grades 1–5)", Backpack],
        ["Upper primary (Grades 6–8)", BookOpen],
        ["Secondary (Grades 9–10)", School],
        ["Higher secondary (Grades 11–12)", GraduationCap],
      ],
      [
        ["B", "C", "D"],
        ["E", "F", "G"],
        ["K", "L", "M"],
        ["N", "O", "P"],
      ],
    ),
  },
  {
    table: 26,
    Icon: Users,
    tone: "teal",
    branches: levelBranches(
      [
        ["Ages 6–10", Backpack],
        ["Ages 11–13", BookOpen],
        ["Ages 14–15", School],
        ["Ages 16–17", GraduationCap],
      ],
      [
        ["B", "C", "D"],
        ["E", "F", "G"],
        ["K", "L", "M"],
        ["N", "O", "P"],
      ],
    ),
  },
  {
    table: 27,
    Icon: Scale,
    tone: "violet",
    branches: (
      [
        ["Primary", Backpack, "B"],
        ["Upper primary", BookOpen, "C"],
        ["Elementary", School, "D"],
        ["Secondary", School, "E"],
        ["Higher secondary", GraduationCap, "F"],
      ] as const
    ).map(([title, Icon, column]) => ({
      title,
      Icon,
      metrics: [["Parity index", column]],
    })),
  },
  {
    table: 33,
    Icon: UserCheck,
    tone: "amber",
    branches: levelBranches(
      [
        ["Primary (Grades 1–5)", Backpack],
        ["Elementary (Grades 1–8)", BookOpen],
        ["Secondary (Grades 1–10)", School],
        ["Higher secondary (Grades 1–12)", GraduationCap],
      ],
      [
        ["B", "C", "D"],
        ["E", "F", "G"],
        ["H", "I", "J"],
        ["K", "L", "M"],
      ],
    ),
  },
];

const budgetBranches = (): BranchSpec[] => [
  {
    title: "Budget estimate",
    Icon: Receipt,
    metrics: [
      ["Amount", "R"],
      ["Share of education spending", "S"],
    ],
  },
  {
    title: "Actual spending",
    Icon: Coins,
    metrics: [
      ["Amount", "N"],
      ["Share of education spending", "O"],
    ],
  },
];

const financeCards: StateCardSpec[] = [
  {
    table: 37,
    Icon: Landmark,
    tone: "blue",
    branches: [
      {
        title: "Earlier year",
        Icon: CalendarClock,
        metrics: [["Percentage", "T"]],
      },
      {
        title: "Revised estimate",
        Icon: FileText,
        metrics: [["Percentage", "U"]],
      },
      {
        title: "Budget estimate",
        Icon: Receipt,
        metrics: [["Percentage", "V"]],
      },
    ],
  },
  {
    table: 39,
    Icon: School,
    tone: "teal",
    scope: "Amounts in ₹ crore",
    branches: budgetBranches(),
  },
  {
    table: 40,
    Icon: GraduationCap,
    tone: "violet",
    scope: "Amounts in ₹ crore",
    branches: budgetBranches(),
  },
];

const cmsReports = [
  { table: "10a", Icon: Users, tone: "blue" },
  { table: "10b", Icon: Coins, tone: "teal" },
  { table: "40b", Icon: Wallet, tone: "amber" },
  { table: "40c", Icon: School, tone: "violet" },
  { table: "40d", Icon: Receipt, tone: "green" },
] satisfies { table: string; Icon: LucideIcon; tone: EquityTone }[];

type GapStatus = "state" | "unpublished" | "withheld" | "external";

const districtGaps: { indicator: string; status: GapStatus; reason: string }[] =
  [
    {
      indicator:
        "Gross enrolment ratio, age-specific enrolment rate and gender parity index",
      status: "state",
      reason:
        "Published for Uttar Pradesh as a whole only. A matching district population count for 2025-26 has not been verified, so district figures cannot be worked out.",
    },
    {
      indicator: "Out-of-school children",
      status: "unpublished",
      reason:
        "No verified district-wide count exists for 2025-26. ASER 2024 gives rural survey estimates of children not enrolled, but these are not district-wide counts and are not shown here.",
    },
    {
      indicator: "Retention rate",
      status: "state",
      reason:
        "Published for Uttar Pradesh only. District dropout and transition rates measure something different.",
    },
    {
      indicator: "Household schooling and preschool attendance",
      status: "external",
      reason:
        "NFHS district results are not part of this dashboard. The UDISE+ preschool indicator above covers Grade 1 entrants only.",
    },
    {
      indicator: "Population, literacy and poverty",
      status: "external",
      reason:
        "Census and IIPS population data and NITI Aayog district poverty estimates are not part of this dashboard.",
    },
    {
      indicator: "Aspirational District status and scores",
      status: "external",
      reason:
        "The official list of districts is not part of this dashboard, and no district performance-score download has been verified.",
    },
    {
      indicator: "District learning trend",
      status: "unpublished",
      reason:
        "This page uses PARAKH Assessment 2024. No comparable earlier district results are available in the dashboard.",
    },
    {
      indicator: "Distribution across PARAKH proficiency levels",
      status: "withheld",
      reason:
        "The scale behind the level-wise distributions and background breakdowns is not yet confirmed, so they are held back. The percentage of proficient students is shown above.",
    },
    {
      indicator: "Teacher sanctioned posts and vacancies",
      status: "unpublished",
      reason:
        "No verified district release. The pupil–teacher ratio and teacher requirement shown are not vacancy counts.",
    },
    {
      indicator: "District infrastructure proportions",
      status: "withheld",
      reason:
        "Some digital-facility percentages are held back because the source column headings and values do not agree.",
    },
    {
      indicator:
        "Budget allocation, actual education spending and household spending",
      status: "state",
      reason:
        "Published for Uttar Pradesh as a whole only. Samagra Shiksha approvals do not show district spending.",
    },
  ];

function friendlyPeriod(period: string): string {
  return period
    .replace("(RE)", "(revised estimate)")
    .replace("(BE)", "(budget estimate)")
    .replace("(ACTUAL)", "(actual)");
}

function cardValue(row: MapObservation): string {
  if (row.value_status === "unresolved_marker") {
    return `No data (${row.value ?? "blank source cell"})`;
  }
  if (typeof row.value !== "number")
    return formatMeasuredValue(row.value, row.unit);
  const number = (digits: number) =>
    row.value!.toLocaleString("en-IN", { maximumFractionDigits: digits });
  switch (row.unit) {
    case "percent":
      return `${number(2)}%`;
    case "ratio/index":
      return row.value.toLocaleString("en-IN", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 2,
      });
    case "Rupees per student":
      return `₹${number(0)}`;
    case "Rupees in thousands":
      return `₹${(row.value / 10_000).toLocaleString("en-IN", { maximumFractionDigits: 0 })} crore`;
    default:
      return formatMeasuredValue(row.value, row.unit);
  }
}

function loadSeries(spec: SeriesSpec, grain: Observation["geography"]["type"]) {
  const workbook = spec.workbook ?? "WB-UP";
  const partition = loadPartition(`${workbook}-T${spec.table}`);
  const sheet = `Tab-${String(spec.table).toLowerCase()}`;
  const key = `${workbook}!${sheet}!${spec.column}`;
  const binding = partition.bindings.find(
    ({ binding_key }) => binding_key === key,
  );
  const observations = partition.observations.filter(
    (row) =>
      row.provenance.binding_key === key &&
      row.geography.type === grain &&
      (grain === "district" || row.geography.id === "up") &&
      (spec.allManagement
        ? row.dimensions["Magagement [A]"] === "All Management"
        : Object.keys(row.dimensions).length === 0),
  );
  const first = observations[0];
  if (
    !binding ||
    !first ||
    observations.some((row) => row.source_period !== first.source_period) ||
    new Set(observations.map((row) => row.geography.id)).size !==
      observations.length
  ) {
    throw new Error(`Invalid ${grain} equity planning series: ${key}.`);
  }
  const rows: MapObservation[] = observations.map(
    ({ geography, source_period, value, value_status, unit }) => ({
      geography,
      source_period,
      value,
      value_status,
      unit,
    }),
  );
  const period = first.source_period;
  return {
    rows,
    source: sourceLabel(binding.source_family),
    period:
      first.estimate_status === "BUDGET ESTIMATE"
        ? `${period} (BE)`
        : period.replace(/^(Assessment 2024|Survey 2025) \(.*\)$/, "$1"),
    unitInferred: binding.unit_status.startsWith("inferred"),
  };
}

function StateIndicatorCard({ spec }: { spec: StateCardSpec }) {
  const title = indicatorLabel({
    sheet: `Tab-${String(spec.table).toLowerCase()}`,
    title: "",
  });
  const branches = spec.branches.map((branch) => ({
    ...branch,
    series: branch.metrics.map(([label, column]) => ({
      label,
      ...loadSeries({ ...spec, column }, "state"),
    })),
  }));
  const all = branches.flatMap(({ series }) => series);
  const meta = [
    EQUITY_INDEX_TITLES[String(spec.table)],
    "Uttar Pradesh",
    spec.scope,
    all.some(({ unitInferred }) => unitInferred) ? "Unit inferred" : undefined,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <EquityIndicatorCard
      Icon={spec.Icon}
      title={title}
      tone={spec.tone}
      meta={meta}
      branches={branches.map(({ series, title, Icon, tone }) => {
        const periods = new Set(series.map(({ period }) => period));
        return {
          title,
          Icon,
          tone,
          period:
            periods.size === 1 ? friendlyPeriod([...periods][0]) : undefined,
          metrics: series.map(({ label, rows: [row] }) => ({
            label,
            value: cardValue(row),
            Icon: genderIcons[label],
          })),
        };
      })}
    />
  );
}

function CmsReportCard({ spec }: { spec: (typeof cmsReports)[number] }) {
  const partition = loadPartition(`WB-IN-T${spec.table.toUpperCase()}`);
  const rows = partition.observations.filter(
    (row) => row.geography.type === "state" && row.geography.id === "up",
  );
  const branches = new Map<string, EquityBranch>();
  for (const { binding } of observationColumns(rows, partition.bindings)) {
    const matches = rows.filter(
      (row) => row.provenance.binding_key === binding.binding_key,
    );
    if (matches.length !== 1) {
      throw new Error(`Invalid CMS state series: ${binding.binding_key}.`);
    }
    const [row] = matches;
    const path = binding.header_path.split(">").map((part) => part.trim());
    // The canonical parser deduplicates adjacent Total headers in CMS's
    // residence > education level > gender hierarchy.
    if (["10a", "10b", "40b"].includes(spec.table) && path.length < 3) {
      if (path[0] === "Total") path.splice(1, 0, "Total");
      if (path.length < 3) path.push("Total");
    }
    const [title, ...labels] = path;
    if (!title || !labels.length) {
      throw new Error(`Missing CMS source headings: ${binding.binding_key}.`);
    }
    let branch = branches.get(title);
    if (!branch) {
      branch = {
        title,
        Icon:
          title === "Rural" ? Trees : title === "Urban" ? Building2 : spec.Icon,
        period: "Survey 2025",
        metrics: [],
      };
      branches.set(title, branch);
    }
    branch.metrics.push({
      label: labels.join(" / "),
      value: cardValue(row),
    });
  }
  if (branches.size === 0)
    throw new Error(`No published CMS data: ${partition.table_id}.`);
  return (
    <EquityIndicatorCard
      Icon={spec.Icon}
      title={indicatorLabel({ sheet: `Tab-${spec.table}`, title: "" })}
      tone={spec.tone}
      meta={`${EQUITY_INDEX_TITLES[spec.table]} · Uttar Pradesh`}
      branches={[...branches.values()]}
    />
  );
}

function sectionReport(label: string, tableIds: string[]): Report {
  const manifest = loadManifest();
  return {
    title: `${label} - Uttar Pradesh`,
    filters:
      "State report; all published periods, source breakdowns and categories for the displayed report cards; raw source units",
    rows: tableIds.flatMap((tableId) => {
      const partition = loadPartition(tableId);
      return reportRows(
        partition.observations.filter(
          (row) => row.geography.type === "state" && row.geography.id === "up",
        ),
        partition,
      );
    }),
    omissions: [
      ...manifest.limitations,
      ...manifest.omissions
        .filter((omission) => tableIds.includes(omission.table_id))
        .map((omission) => `${omission.binding_key}: ${omission.reason}`),
    ],
  };
}

export default function EquityPlanningPage() {
  const lenses: EquityLens[] = lensSpecs.map((spec) => ({
    title: spec.title,
    group: spec.group,
    order: spec.order,
    ...loadSeries(spec, "district"),
  }));
  const incomplete = lenses.flatMap((lens) => {
    const reported = new Set(
      lens.rows
        .filter((row) => row.value_status !== "unresolved_marker")
        .map((row) => row.geography.id),
    );
    const missing = districts.filter(
      (district) => !reported.has(district.district_id),
    );
    return missing.length > 0 ? [{ lens, missing }] : [];
  });
  return (
    <div className="stack">
      <header className="panel hero">
        <p className="eyebrow">Uttar Pradesh · District evidence</p>
        <h1>
          <MapPinned size={26} aria-hidden="true" /> Equity planning
        </h1>
      </header>
      <EquityPlanEvidence districts={districts} />
      <EquityExplorer
        lenses={lenses}
        districts={districts}
        map={loadApprovedDistrictMap()}
      />
      <section className="stack" aria-labelledby="equity-context">
        <div>
          <h2 id="equity-context">Inclusion and finance</h2>
          <p>
            These figures apply to Uttar Pradesh as a whole, not to individual
            districts.
          </p>
        </div>
        <section
          id="inclusion"
          className="stack"
          aria-label="Inclusion indicator cards"
        >
          <div className="heading-actions">
            <h3>Inclusion</h3>
            <ExcelDownload
              report={sectionReport(
                "Inclusion",
                inclusionCards.map((spec) => `WB-UP-T${spec.table}`),
              )}
              filename="uttar-pradesh-inclusion"
            />
          </div>
          <div className="equity-card-grid">
            {inclusionCards.map((spec) => (
              <StateIndicatorCard key={spec.table} spec={spec} />
            ))}
          </div>
        </section>
        <section
          id="finance"
          className="stack"
          aria-label="Finance indicator cards"
        >
          <div className="heading-actions">
            <h3>Finance</h3>
            <ExcelDownload
              report={sectionReport("Finance", [
                ...financeCards.map((spec) => `WB-UP-T${spec.table}`),
                ...cmsReports.map(
                  (spec) => `WB-IN-T${spec.table.toUpperCase()}`,
                ),
              ])}
              filename="uttar-pradesh-finance"
            />
          </div>
          <div className="equity-card-grid">
            {financeCards.map((spec) => (
              <StateIndicatorCard key={spec.table} spec={spec} />
            ))}
            {cmsReports.map((spec) => (
              <CmsReportCard key={spec.table} spec={spec} />
            ))}
          </div>
        </section>
      </section>
      <section
        id="equity-data-availability"
        className="panel stack"
        aria-labelledby="equity-availability-title"
      >
        <div>
          <h2 id="equity-availability-title">
            Data not available by indicator
          </h2>
          <p>
            Missing or withheld district values are never replaced with zeros or
            state figures.
          </p>
        </div>
        <EquityAvailability
          gaps={districtGaps}
          districtCount={districts.length}
          incomplete={incomplete.map(({ lens, missing }) => ({
            title: lens.title,
            source: lens.source,
            period: lens.period,
            missing: missing.map(({ canonical_label }) => canonical_label),
          }))}
        />
      </section>
    </div>
  );
}
