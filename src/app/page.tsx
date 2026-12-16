import { EquityExplorer, type EquityLens } from "@/components/equity-explorer";
import {
  EquityIntroduction,
  EquityPriorityEvidence,
} from "@/components/equity-plan-evidence";
import { EquityDistrictPlanning } from "@/components/equity-district-planning";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { districts } from "@/lib/dashboard-data";
import { loadEquitySeries, type EquitySeriesSpec } from "@/lib/equity-data";
import { loadEquityBottomTen } from "@/lib/equity-bottom-ten";
import { DistrictDiscovery } from "@/components/district-discovery";

export const metadata = { title: "Equity planning | UP Education" };

const preschool = "Preschool";
const disability = "Disability access";
const learning = "Learning";
const progression = "Progression";
const gender = "Gender and social groups";
const teachers = "Teachers";
const facilities = "Facilities and digital access";
const performance = "District performance";
const topicOrder = [
  progression,
  learning,
  gender,
  disability,
  teachers,
  facilities,
  preschool,
  performance,
];

const lensSpecs: (EquitySeriesSpec &
  Pick<EquityLens, "title" | "group" | "order" | "description"> & {
    ranked?: true;
  })[] = [
  {
    title: "Transition from Grade 8 to 9",
    group: progression,
    table: 31,
    column: "X",
    order: "low",
    ranked: true,
  },
  {
    title: "Primary dropout rate",
    group: progression,
    table: 30,
    column: "F",
    order: "high",
  },
  {
    title: "Upper-primary dropout rate",
    group: progression,
    table: 30,
    column: "X",
    order: "high",
    ranked: true,
  },
  {
    title: "Secondary dropout rate",
    group: progression,
    table: 30,
    column: "BH",
    order: "high",
    ranked: true,
  },
  {
    title: "Girls' transition from Grade 8 to 9",
    group: gender,
    table: 31,
    column: "W",
    order: "low",
    ranked: true,
  },
  {
    title: "Boys' transition from Grade 8 to 9",
    group: gender,
    table: 31,
    column: "V",
    order: "low",
    ranked: true,
  },
  {
    title: "Grade 1 students without preschool experience (all schools)",
    group: preschool,
    table: 24,
    column: "AB",
    management: "All Management",
    order: "high",
    ranked: true,
  },
  {
    title:
      "Grade 1 students without preschool experience (state government schools)",
    group: preschool,
    table: 24,
    column: "AB",
    management: "State Government",
    order: "high",
    ranked: true,
  },
  {
    title:
      "Enrolment share of children with special needs (Grades 6–8, all schools)",
    group: disability,
    table: 23,
    column: "AD",
    order: "name",
  },
  {
    title:
      "Enrolment share of children with special needs (Grades 6–8, state government schools)",
    group: disability,
    table: 23,
    column: "AG",
    order: "name",
  },
  {
    title:
      "Enrolment share of children with special needs (pre-primary, state government schools)",
    group: disability,
    table: 23,
    column: "U",
    order: "name",
  },
  {
    title: "Language proficiency in Grade 3",
    group: learning,
    table: 44,
    column: "C",
    order: "low",
  },
  {
    title: "Mathematics proficiency in Grade 3",
    group: learning,
    table: 44,
    column: "D",
    order: "low",
  },
  {
    title: "Language proficiency in Grade 6",
    group: learning,
    table: 44,
    column: "E",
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
    title: "Language proficiency in Grade 9",
    group: learning,
    table: 44,
    column: "H",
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
    group: teachers,
    table: 14,
    column: "F",
    order: "high",
  },
  {
    title: "Pupil–teacher ratio in Grades 1–5 (state government schools)",
    group: teachers,
    table: 14,
    column: "M",
    order: "high",
  },
  {
    title: "Schools with functional drinking water (all schools)",
    group: facilities,
    table: 3,
    column: "AZ",
    management: "All Management",
    order: "low",
  },
  {
    title: "Schools with functional drinking water (state government schools)",
    group: facilities,
    table: 3,
    column: "AZ",
    management: "State Government",
    order: "low",
  },
  {
    title: "Schools with electricity (all schools)",
    group: facilities,
    table: 3,
    column: "BH",
    management: "All Management",
    order: "low",
  },
  {
    title: "Schools with electricity (state government schools)",
    group: facilities,
    table: 3,
    column: "BH",
    management: "State Government",
    order: "low",
  },
  {
    title: "District Performance Grading Index (PGI) grade",
    group: performance,
    table: 35,
    column: "G",
    order: "name",
  },
  {
    title: "Transition from Grade 5 to 6",
    group: progression,
    table: 31,
    column: "F",
    order: "low",
    ranked: true,
  },
  {
    title: "Transition from Grade 10 to 11",
    group: progression,
    table: 31,
    column: "AP",
    order: "low",
    ranked: true,
  },
  {
    title: "Girls' transition from Grade 5 to 6",
    group: gender,
    table: 31,
    column: "E",
    order: "low",
    ranked: true,
  },
  {
    title: "Girls' transition from Grade 10 to 11",
    group: gender,
    table: 31,
    column: "AO",
    order: "low",
    ranked: true,
  },
  {
    title: "Boys' transition from Grade 10 to 11",
    group: gender,
    table: 31,
    column: "AN",
    order: "low",
    ranked: true,
  },
  {
    title: "Upper-primary dropout rate for girls",
    group: gender,
    table: 30,
    column: "W",
    order: "high",
    ranked: true,
  },
  {
    title: "Upper-primary dropout rate for boys",
    group: gender,
    table: 30,
    column: "V",
    order: "high",
    ranked: true,
  },
  {
    title: "Secondary dropout rate for girls",
    group: gender,
    table: 30,
    column: "BG",
    order: "high",
    ranked: true,
  },
  {
    title: "Secondary dropout rate for boys",
    group: gender,
    table: 30,
    column: "BF",
    order: "high",
    ranked: true,
  },
  {
    title: "State government schools with one teacher",
    group: teachers,
    table: 9,
    column: "T",
    order: "high",
    ranked: true,
  },
  {
    title: "State government schools without a ramp with handrail",
    group: disability,
    table: 3,
    column: "AY",
    management: "State Government",
    derive: "without-facility",
    order: "high",
    ranked: true,
  },
  {
    title: "State government schools without electricity",
    group: facilities,
    table: 3,
    column: "BH",
    management: "State Government",
    derive: "without-facility",
    order: "high",
    ranked: true,
  },
  {
    title: "State government schools without functional drinking water",
    group: facilities,
    table: 3,
    column: "AZ",
    management: "State Government",
    derive: "without-facility",
    order: "high",
    ranked: true,
  },
  {
    title: "State government schools without internet",
    group: facilities,
    table: 4,
    column: "AE",
    derive: "without-internet",
    order: "high",
    ranked: true,
    description:
      "Share without internet among state government schools with a reported internet status.",
  },
];

export default function EquityPlanningPage() {
  const map = loadApprovedDistrictMap();
  const lenses = lensSpecs.map((spec) => ({
    title: spec.title,
    group: spec.group,
    order: spec.order,
    ranked: spec.ranked,
    description:
      spec.group === learning
        ? "Percentage of students reported as proficient in this subject and grade, not an average assessment score or an annual trend."
        : spec.description,
    ...loadEquitySeries(spec, "district"),
    reference:
      spec.table === 35 ? undefined : loadEquitySeries(spec, "state").rows[0],
  }));
  return (
    <div className="stack equity-planning-page">
      <EquityIntroduction />
      <DistrictDiscovery map={map} />
      <div className="equity-dashboard-layout">
        <div className="stack equity-dashboard-content">
          <noscript>
            <p className="notice">
              Parameter and indicator switching require JavaScript. The focus
              lists and initial indicator tables remain available.
            </p>
          </noscript>
          <section
            id="district-overview"
            className="stack equity-page-section"
            aria-label="Bottom-ten district indicators and equity parameters"
          >
            <EquityDistrictPlanning
              districts={districts}
              map={map}
              indicators={loadEquityBottomTen()}
              priorityEvidence={
                <EquityPriorityEvidence districts={districts} />
              }
            />
          </section>
          <section
            id="equity-gaps"
            className="stack equity-page-section"
            aria-label="Education gaps"
          >
            <EquityExplorer
              lenses={lenses}
              districts={districts}
              map={map}
              groups={topicOrder}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
