import {
  Backpack,
  BookOpen,
  Building2,
  CalendarClock,
  Coins,
  GraduationCap,
  Landmark,
  Mars,
  Receipt,
  FileText,
  School,
  Trees,
  TrendingUp,
  UserCheck,
  Users,
  Venus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  EquityIndicatorCard,
  type EquityBranch,
  type EquityTone,
} from "@/components/equity-indicator-card";
import { EQUITY_INDEX_TITLES, indicatorLabel } from "@/lib/catalogue";
import { loadPartition } from "@/lib/dashboard-data";
import {
  loadEquitySeries,
  formatEquityValue,
  type EquitySeriesSpec,
} from "@/lib/equity-data";
import { observationColumns } from "@/lib/observation-layout";

type BranchSpec = {
  title: string;
  Icon: LucideIcon;
  tone?: EquityTone;
  metrics: [label: string, column: string][];
};

type StateCardSpec = Omit<EquitySeriesSpec, "column"> & {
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
  { table: "40b", Icon: Wallet, tone: "amber" },
  { table: "40c", Icon: School, tone: "violet" },
  { table: "40d", Icon: Receipt, tone: "green" },
] satisfies { table: string; Icon: LucideIcon; tone: EquityTone }[];

function friendlyPeriod(period: string): string {
  return period
    .replace("(RE)", "(revised estimate)")
    .replace("(BE)", "(budget estimate)")
    .replace("(ACTUAL)", "(actual)");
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
      ...loadEquitySeries({ ...spec, column }, "state"),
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
            value: formatEquityValue(row),
            Icon: genderIcons[label],
            gender:
              label === "Boys"
                ? "male"
                : label === "Girls"
                  ? "female"
                  : undefined,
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
        tone:
          title === "Male" ? "blue" : title === "Female" ? "rose" : undefined,
        period: "Survey 2025",
        metrics: [],
      };
      branches.set(title, branch);
    }
    branch.metrics.push({
      label: `${labels.join(" / ")}${spec.table === "10a" ? "" : " Avg."}`,
      value: formatEquityValue(row),
      average: spec.table !== "10a",
      gender: [title, ...labels].includes("Male")
        ? "male"
        : [title, ...labels].includes("Female")
          ? "female"
          : undefined,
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

export function EquityReports() {
  return (
    <section className="stack" aria-labelledby="equity-context">
      <div>
        <h2
          id="equity-context"
          className="!m-0 border-l-4 border-orange-700 pl-3 !text-xl !font-bold text-orange-950"
        >
          Inclusion and finance
        </h2>
      </div>
      <section
        id="inclusion"
        className="stack"
        aria-label="Inclusion indicator cards"
      >
        <div className="heading-actions">
          <h3>Inclusion</h3>
        </div>
        <div className="equity-card-grid equity-card-grid--inclusion">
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
        </div>
        <div className="equity-card-grid equity-card-grid--finance">
          {financeCards.map((spec) => (
            <StateIndicatorCard key={spec.table} spec={spec} />
          ))}
        </div>
        <div className="equity-card-grid">
          {cmsReports.map((spec) => (
            <CmsReportCard key={spec.table} spec={spec} />
          ))}
        </div>
      </section>
    </section>
  );
}
