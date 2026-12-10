import Link from "next/link";
import {
  Accessibility,
  BookOpen,
  Building2,
  ChevronDown,
  GraduationCap,
  Heart,
  School,
  Users,
  UserRound,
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
    Icon: School,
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
    <section className="panel stack" aria-labelledby="equity-plan-evidence">
      <div>
        <h2 id="equity-plan-evidence">
          District priorities and AWP&amp;B 2027–28
        </h2>
        <p>
          Evidence and recommendations from the owner-supplied December 2026
          analysis. These planning proposals are not government decisions.
        </p>
      </div>

      <div className="equity-plan-overview">
        <div className="stack">
          <div>
            <h3>15 recurring-priority districts</h3>
            <p className="heading-hint">
              Count of appearances among the ten most disadvantaged across 120
              indicators; not a score or composite index. ST indicators are
              excluded from this count because only 17 districts are ranked.
            </p>
          </div>
          <div className="table-scroll">
            <table>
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
            <h3>PAB allocation and execution signals</h3>
            <p className="heading-hint">
              Figures reported in the supplied recommendation note; verify
              against the primary PAB minutes before operational use.
            </p>
          </div>
          <dl className="equity-plan-signals">
            <div>
              <dt>Priority districts’ share of State Government schools</dt>
              <dd>22.8%</dd>
            </div>
            <div>
              <dt>Share of new secondary schools approved in 2026–27</dt>
              <dd>32%</dd>
            </div>
            <div>
              <dt>Share of CwSN toilets approved in 2026–27</dt>
              <dd>25%</dd>
            </div>
            <div>
              <dt>Share of elementary ICT labs approved in 2026–27</dt>
              <dd>23%</dd>
            </div>
            <div>
              <dt>Share of KGBV works approved in 2026–27</dt>
              <dd>22%</dd>
            </div>
            <div>
              <dt>Share of dilapidated-building replacements in 2026–27</dt>
              <dd>20%</dd>
            </div>
            <div>
              <dt>Non-recurring budget utilisation</dt>
              <dd>46.6% → 63.4%</dd>
              <small>2024–25 to 2025–26</small>
            </div>
            <div>
              <dt>Actual spill-over carried into 2026–27</dt>
              <dd>₹1,31,240 lakh</dd>
            </div>
          </dl>
          <p>
            The note recommends district-weighted non-salary allocations and
            completing pending works before proposing new ones.
          </p>
        </div>
      </div>

      <div>
        <h3>Recommendations by equity theme</h3>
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
        Source:{" "}
        <em>
          Uttar Pradesh District Equity Analysis and PAB 2025–26 / 2026–27
        </em>{" "}
        and{" "}
        <em>UP AWP&amp;B 2027–28: Equity-Driven Investment Recommendations</em>,
        supplied 9 December 2026. Redistribution rights have not been
        independently verified; this material is shown for the local preview
        only.
      </p>
    </section>
  );
}
