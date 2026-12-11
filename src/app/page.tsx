import { ArrowDown, Compass, MapPinned, Target } from "lucide-react";
import { EquityExplorer, type EquityLens } from "@/components/equity-explorer";
import {
  EquityPlanEvidence,
  getEquityRecommendations,
} from "@/components/equity-plan-evidence";
import { EquityDistrictPlanning } from "@/components/equity-district-planning";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { districts } from "@/lib/dashboard-data";
import { loadEquitySeries, type EquitySeriesSpec } from "@/lib/equity-data";

export const metadata = { title: "Equity planning | UP Education" };

const access = "Access and inclusion";
const learning = "Learning";
const resources = "Teachers and facilities";

const lensSpecs: (EquitySeriesSpec &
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

export default function EquityPlanningPage() {
  const map = loadApprovedDistrictMap();
  const lenses: EquityLens[] = lensSpecs.map((spec) => ({
    title: spec.title,
    group: spec.group,
    order: spec.order,
    ...loadEquitySeries(spec, "district"),
  }));
  return (
    <div className="stack">
      <header className="panel hero equity-page-hero">
        <div>
          <h1>
            <MapPinned size={26} aria-hidden="true" /> Equity planning
          </h1>
        </div>
        <nav className="equity-quick-links" aria-label="On this page">
          <a className="equity-tone-blue" href="#district-planning-title">
            <MapPinned size={17} aria-hidden="true" /> Plan by district
          </a>
          <a className="equity-tone-teal" href="#equity-plan-evidence">
            <Compass size={17} aria-hidden="true" /> Planning overview
          </a>
          <a className="equity-tone-violet" href="#equity-recommendations">
            <Target size={17} aria-hidden="true" /> Recommendations
          </a>
          <a className="equity-tone-amber" href="#equity-explorer-title">
            <ArrowDown size={17} aria-hidden="true" /> Explore districts
          </a>
        </nav>
      </header>
      <EquityDistrictPlanning
        districts={districts}
        map={map}
        recommendations={getEquityRecommendations(districts)}
      />
      <EquityPlanEvidence districts={districts} />
      <EquityExplorer lenses={lenses} districts={districts} map={map} />
    </div>
  );
}
