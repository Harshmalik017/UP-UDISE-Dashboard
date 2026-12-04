import { Home as HomeIcon } from "lucide-react";
import {
  DistrictsSection,
  OverviewSection,
  StateSection,
  DataSources,
} from "@/components/home-sections";

export const metadata = { title: "Home | UP Education" };

export default function Home() {
  return (
    <div className="stack">
      <header className="panel hero">
        <h1>
          <HomeIcon size={26} aria-hidden="true" /> A Closer view of Uttar
          Pradesh School Education
        </h1>
        <DataSources />
      </header>
      <OverviewSection />
      <DistrictsSection />
      <StateSection />
    </div>
  );
}
