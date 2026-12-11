import { Home as HomeIcon } from "lucide-react";
import {
  DataSources,
  HeroBandSection,
  OverviewChartsSection,
} from "@/components/home-sections";
import { EquityReports } from "@/components/equity-reports";

export const metadata = { title: "UDISE+ | UP Education" };

export default function Home() {
  return (
    <div className="stack">
      <header className="panel hero">
        <h1>
          <HomeIcon size={26} aria-hidden="true" /> UDISE+: A closer view of
          Uttar Pradesh school education
        </h1>
      </header>
      <HeroBandSection />
      <OverviewChartsSection />
      <EquityReports />
      <section className="panel" aria-label="Data sources">
        <h2>Data sources</h2>
        <DataSources />
      </section>
    </div>
  );
}
