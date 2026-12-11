import Link from "next/link";
import {
  Accessibility,
  ArrowRightLeft,
  Baby,
  BarChart3,
  BedDouble,
  BookOpen,
  Building2,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  GraduationCap,
  Heart,
  Landmark,
  Laptop,
  ListChecks,
  MapPinned,
  PieChart,
  School,
  TrendingUp,
  Users,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";

type District = { district_id: string; canonical_label: string };
type PriorityGroup = { label: string; districts: string[] };
type Recommendation = {
  title: string;
  Icon: LucideIcon;
  action: string;
  groups: PriorityGroup[];
};

const priorityDistricts = [
  ["Bahraich", 53, true],
  ["Siddharthnagar", 49, true],
  ["Pilibhit", 46, false],
  ["Balrampur", 45, true],
  ["Kannauj", 39, false],
  ["Kheri", 38, false],
  ["Sitapur", 38, false],
  ["Banda", 36, false],
  ["Shrawasti", 32, true],
  ["Amethi", 31, false],
  ["Bara Banki", 31, false],
  ["Sonbhadra", 30, true],
  ["Budaun", 29, false],
  ["Farrukhabad", 28, false],
  ["Chitrakoot", 27, true],
] as const;

const transitionRates = [
  ["Uttar Pradesh", "78.7%"],
  ["India", "88.3%"],
  ["General", "86.7%"],
  ["Muslim", "72.7%"],
  ["Scheduled Caste (SC)", "73.6%"],
  ["Scheduled Tribe (ST)", "68.0%"],
] as const;

const signals = [
  {
    label: "Priority districts’ share of State Government schools",
    value: "22.8%",
    Icon: School,
  },
  {
    label: "Share of new secondary schools approved in 2026–27",
    value: "32%",
    Icon: Building2,
  },
  {
    label: "Share of CwSN toilets approved in 2026–27",
    value: "25%",
    Icon: Accessibility,
  },
  {
    label: "Share of elementary ICT labs approved in 2026–27",
    value: "23%",
    Icon: Laptop,
  },
  {
    label: "Share of KGBV works approved in 2026–27",
    value: "22%",
    Icon: BedDouble,
  },
  {
    label: "Share of dilapidated-building replacements in 2026–27",
    value: "20%",
    Icon: Wrench,
  },
  {
    label: "Non-recurring budget utilisation",
    value: "46.6% → 63.4%",
    note: "2024–25 to 2025–26",
    Icon: TrendingUp,
  },
  {
    label: "Actual spill-over carried into 2026–27",
    value: "₹1,31,240 lakh",
    Icon: Landmark,
  },
] as const;

const planningTargets = [
  [
    "Class 8 to 9 transition in priority districts",
    "At least 72%",
    ArrowRightLeft,
  ],
  ["Upper-primary dropout in priority districts", "Below 8%", GraduationCap],
  ["Vacant KGBV seats reported in PAB", "Fill 10,335 seats", BedDouble],
  [
    "Inclusive-education training",
    "At least one trained teacher in every school enrolling CwSN",
    Accessibility,
  ],
  ["Non-recurring budget utilisation", "At least 75%", PieChart],
] as const;

const crossCuttingActions = [
  ["Use equity evidence to weight district allocations.", MapPinned],
  ["Complete pending works before approving new sanctions.", Wrench],
  [
    "Tag activities and report outcomes disaggregated by relevant groups.",
    ClipboardList,
  ],
  [
    "Target vocational education where secondary dropout is highest.",
    GraduationCap,
  ],
  ["Confirm indicative targets, baselines and definitions.", ListChecks],
  ["Conduct an annual district equity review.", CalendarCheck],
] as const;

const recommendations: Recommendation[] = [
  {
    title: "Learning outcomes",
    Icon: BookOpen,
    action:
      "Strengthen language and mathematics support in Grades 6–9, pair remediation with DIET and BRC mentoring, and target the reported SC learning gaps.",
    groups: [
      {
        label: "Grade 9 language",
        districts: [
          "Bijnor",
          "Kannauj",
          "Shahjahanpur",
          "Mainpuri",
          "Pilibhit",
          "Rae Bareli",
          "Unnao",
          "Amethi",
          "Auraiya",
          "Bahraich",
        ],
      },
      {
        label: "Grade 9 mathematics",
        districts: [
          "Pilibhit",
          "Amethi",
          "Gonda",
          "Shahjahanpur",
          "Siddharthnagar",
          "Unnao",
          "Banda",
          "Kannauj",
          "Mainpuri",
          "Bara Banki",
        ],
      },
    ],
  },
  {
    title: "Transition and access",
    Icon: School,
    action:
      "Prioritise secondary access in low-transition areas, prepare proposals against habitation distance norms, complete pending works, and restore transport support.",
    groups: [
      {
        label: "Lowest Class 8→9 transition",
        districts: [
          "Balrampur",
          "Bahraich",
          "Chitrakoot",
          "Sitapur",
          "Pilibhit",
          "Kheri",
          "Bara Banki",
          "Farrukhabad",
          "Banda",
          "Siddharthnagar",
        ],
      },
    ],
  },
  {
    title: "Dropout and retention",
    Icon: GraduationCap,
    action:
      "Direct out-of-school support and community mobilisation towards higher-need districts, with early-warning follow-up in Grades 6–8 and secondary bridge support.",
    groups: [
      {
        label: "Highest upper-primary dropout",
        districts: [
          "Sitapur",
          "Pilibhit",
          "Banda",
          "Chitrakoot",
          "Farrukhabad",
          "Unnao",
          "Balrampur",
          "Bahraich",
          "Hardoi",
          "Siddharthnagar",
        ],
      },
      {
        label: "Highest secondary dropout",
        districts: ["Unnao", "Shrawasti", "Sonbhadra", "Sant Kabir Nagar"],
      },
    ],
  },
  {
    title: "Gender equity",
    Icon: Heart,
    action:
      "Use vacant KGBV places for girls at risk of not entering Class 9 before adding capacity; complete pending hostel works and address transport barriers.",
    groups: [
      {
        label: "Lowest girls’ transition",
        districts: [
          "Bahraich",
          "Balrampur",
          "Sitapur",
          "Pilibhit",
          "Chitrakoot",
          "Kheri",
          "Banda",
          "Farrukhabad",
          "Hardoi",
          "Bara Banki",
        ],
      },
      {
        label: "Lower girls’ higher-secondary enrolment share",
        districts: ["Shrawasti", "Budaun"],
      },
    ],
  },
  {
    title: "SC, ST and Muslim children",
    Icon: Users,
    action:
      "Track transition and planned support by social group, converge with scholarship and hostel schemes, and address the reported gaps for ST children in Sonbhadra and Lalitpur.",
    groups: [
      {
        label: "SC focus",
        districts: [
          "Balrampur",
          "Bahraich",
          "Chitrakoot",
          "Shrawasti",
          "Sitapur",
        ],
      },
      {
        label: "Muslim/minority focus",
        districts: [
          "Shrawasti",
          "Bahraich",
          "Kheri",
          "Balrampur",
          "Sitapur",
          "Mathura",
          "Baghpat",
          "Bulandshahr",
          "Etah",
          "Hapur",
        ],
      },
      { label: "ST focus", districts: ["Lalitpur", "Sonbhadra"] },
    ],
  },
  {
    title: "Children with special needs",
    Icon: Accessibility,
    action:
      "Reconcile UDISE+, PRABANDH and UDID records, prioritise accessible facilities and secondary support, and complete approved special-educator recruitment.",
    groups: [
      {
        label: "Lowest secondary retention proxy",
        districts: ["Balrampur", "Shamli", "Sitapur", "Bahraich", "Pilibhit"],
      },
      {
        label: "Largest CwSN facility gaps",
        districts: ["Jalaun", "Banda", "Balrampur", "Siddharthnagar", "Mahoba"],
      },
    ],
  },
  {
    title: "Infrastructure and digital facilities",
    Icon: Building2,
    action:
      "Use school-level gap lists to prioritise basic works and review progress quarterly; release ICT support where electricity and internet are available.",
    groups: [
      {
        label: "Highest share of government schools without electricity",
        districts: [
          "Banda",
          "Sonbhadra",
          "Pratapgarh",
          "Ballia",
          "Sant Kabir Nagar",
        ],
      },
      {
        label: "Highest share without internet",
        districts: ["Budaun", "Hardoi", "Ghaziabad", "Azamgarh", "Gonda"],
      },
    ],
  },
  {
    title: "Teacher availability",
    Icon: UserRound,
    action:
      "Redeploy surplus teachers to the highest-need districts before new recruitment, and prioritise subject-teacher, BRC and female-teacher deployment gaps.",
    groups: [
      {
        label: "Highest reported teacher-availability gaps",
        districts: [
          "Shrawasti",
          "Bahraich",
          "Balrampur",
          "Sonbhadra",
          "Kheri",
          "Budaun",
          "Sambhal",
          "Shahjahanpur",
          "Pilibhit",
          "Siddharthnagar",
        ],
      },
    ],
  },
  {
    title: "Early childhood care and education",
    Icon: Baby,
    action:
      "Clear pending pre-primary works, expand school-linked provision with co-located Anganwadi centres, and target furniture and play material by reported need.",
    groups: [
      {
        label: "Highest share of Grade 1 entrants without preschool experience",
        districts: [
          "Balrampur",
          "Shrawasti",
          "Budaun",
          "Bahraich",
          "Muzaffarnagar",
        ],
      },
    ],
  },
];

function districtName(name: string, districts: District[]) {
  const district = districts.find(
    ({ canonical_label }) =>
      canonical_label.toLocaleLowerCase("en") === name.toLocaleLowerCase("en"),
  );
  return district ? (
    <Link href={`/districts/${district.district_id}`}>{name}</Link>
  ) : (
    name
  );
}

export function EquityPlanEvidence({ districts }: { districts: District[] }) {
  return (
    <section
      className="panel stack equity-plan"
      aria-labelledby="equity-plan-evidence"
    >
      <div className="equity-section-intro">
        <span className="equity-section-icon" aria-hidden="true">
          <BarChart3 size={22} />
        </span>
        <div>
          <h2 id="equity-plan-evidence">
            District priorities and AWP&amp;B 2027–28
          </h2>
          <p>
            Evidence and recommendations from the owner-supplied December 2026
            analysis. These planning proposals are not government decisions.
          </p>
        </div>
      </div>

      <div className="stack">
        <div>
          <h3>PAB allocation and execution signals</h3>
          <p className="heading-hint">
            These are reported secondary-source summaries, not independently
            verified operational figures. Many 2026–27 issue figures use UDISE+
            2024–25, while district rankings use UDISE+ 2025–26.
          </p>
        </div>
        <dl className="equity-plan-signals">
          {signals.map(({ label, value, Icon, ...signal }, index) => (
            <div
              key={label}
              className={`equity-tone-${["blue", "teal", "violet", "amber", "rose", "green"][index % 6]}`}
            >
              <span className="equity-metric-icon" aria-hidden="true">
                <Icon size={19} />
              </span>
              <dt>{label}</dt>
              <dd>{value}</dd>
              {"note" in signal && <small>{signal.note}</small>}
            </div>
          ))}
        </dl>
      </div>

      <div className="equity-plan-overview">
        <div className="stack">
          <div>
            <h3>15 recurring-priority districts</h3>
            <p className="heading-hint">
              Number of appearances among the most disadvantaged across 120
              indicators; not a score or composite index. The analysis covers
              128 indicators in total. Language and mathematics are ranked
              separately, and ST indicators are excluded from this count because
              they rank only 17 districts.
            </p>
          </div>
          <div
            className="table-scroll"
            tabIndex={0}
            role="region"
            aria-label="Recurring-priority districts"
          >
            <table aria-label="Recurring-priority districts">
              <thead>
                <tr>
                  <th scope="col">District</th>
                  <th scope="col">Appearances / 120</th>
                  <th scope="col">Aspirational district</th>
                </tr>
              </thead>
              <tbody>
                {priorityDistricts.map(([name, count, aspirational]) => (
                  <tr key={name}>
                    <th scope="row">{districtName(name, districts)}</th>
                    <td>{count}</td>
                    <td>{aspirational ? "Yes" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="stack">
          <div>
            <h3>Class 8 to 9 transition</h3>
            <p className="heading-hint">
              The reported UP rate is below the national rate, with lower
              reported transition for Muslim, SC and ST children.
            </p>
          </div>
          <dl className="equity-plan-rates">
            {transitionRates.map(([group, rate], index) => (
              <div
                key={group}
                className={`equity-tone-${["blue", "teal", "violet", "amber", "rose", "green"][index % 6]}`}
              >
                <span className="equity-metric-icon" aria-hidden="true">
                  <Users size={19} />
                </span>
                <dt>{group}</dt>
                <dd>{rate}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="stack">
        <div>
          <h3>Indicative planning targets</h3>
          <p className="heading-hint">
            Targets cited in the recommendation note for planning consideration;
            they are not approved government commitments.
          </p>
        </div>
        <dl className="equity-plan-targets">
          {planningTargets.map(([label, target, Icon], index) => (
            <div
              key={label}
              className={`equity-tone-${["blue", "teal", "violet", "amber", "rose"][index]}`}
            >
              <span className="equity-metric-icon" aria-hidden="true">
                <Icon size={19} />
              </span>
              <dt>{label}</dt>
              <dd>{target}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="stack">
        <h3>Cross-cutting implementation actions</h3>
        <ol className="equity-plan-actions">
          {crossCuttingActions.map(([action, Icon], index) => (
            <li
              key={action}
              className={`equity-tone-${["blue", "teal", "violet", "amber", "rose", "green"][index]}`}
            >
              <span className="equity-metric-icon" aria-hidden="true">
                <Icon size={19} />
              </span>
              <span>{action}</span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 id="equity-recommendations">Recommendations by equity theme</h3>
        <p className="heading-hint">
          Open a card to see the districts highlighted for each theme.
        </p>
        <div className="equity-recommendations">
          {recommendations.map(({ title, Icon, action, groups }, index) => (
            <details
              key={title}
              className={`equity-recommendation equity-tone-${["blue", "teal", "amber", "rose", "violet", "green"][index % 6]}`}
            >
              <summary>
                <span className="equity-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{action}</small>
                  <span className="equity-recommendation-prompt">
                    View focus districts
                  </span>
                </span>
                <ChevronDown
                  className="equity-recommendation-chevron"
                  size={18}
                  aria-hidden="true"
                />
              </summary>
              <div className="equity-recommendation-detail">
                {groups.map(({ label, districts: names }) => (
                  <p key={label}>
                    <strong>{label}:</strong>{" "}
                    {names
                      .map((name) => districtName(name, districts))
                      .map((name, districtIndex) => (
                        <span key={districtIndex}>
                          {districtIndex > 0 ? ", " : ""}
                          {name}
                        </span>
                      ))}
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>

      <p className="heading-hint">
        Source: owner-supplied{" "}
        <em>
          Uttar Pradesh District Equity Analysis and PAB 2025–26 / 2026–27
        </em>{" "}
        workbook and{" "}
        <em>Uttar Pradesh AWP&amp;B 2027–28 Equity Recommendations</em>. Some
        group-specific district measures are proxies, and the source notes data
        gaps and anomalies; verify PAB figures against primary minutes before
        operational use. This page summarizes the source material and does not
        reproduce every workbook row or create a new observation feed.
      </p>
    </section>
  );
}
