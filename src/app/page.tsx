import { Suspense } from "react";
import { ArrowLeftRight, Home as HomeIcon } from "lucide-react";
import {
  DataSources,
  HeroBandSection,
  OverviewChartsSection,
} from "@/components/home-sections";
import { InlineIndicators } from "@/components/inline-indicators";
import { ComparisonPanel } from "@/components/comparison-panel";
import { TOPICS } from "@/lib/catalogue";
import type { Query } from "@/lib/dashboard-types";

export const metadata = { title: "Home | UP Education" };

async function HomeDynamicSections({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const view = typeof query.view === "string" ? query.view : undefined;
  const requestedTopic =
    typeof query.topic === "string" ? query.topic : undefined;
  const activeTopic = TOPICS.some(([slug]) => slug === requestedTopic)
    ? requestedTopic!
    : "school-profile";

  const indicatorsQuery = view === "indicators" ? query : {};
  const comparisonQuery = view === "comparison" ? query : {};

  return (
    <>
      <InlineIndicators
        activeTopic={activeTopic}
        query={indicatorsQuery}
        actionPath="/"
      />
      <section
        id="comparison"
        className="inline-section"
        aria-labelledby="comparison-heading"
      >
        <div>
          <h2 id="comparison-heading">
            <ArrowLeftRight size={20} aria-hidden="true" /> Compare districts
          </h2>
          <p className="source-note">
            Choose up to four districts. Add Uttar Pradesh as a separate
            reference.
          </p>
        </div>
        <ComparisonPanel query={comparisonQuery} />
      </section>
    </>
  );
}

export default function Home({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return (
    <div className="stack">
      <header className="panel hero">
        <h1>
          <HomeIcon size={26} aria-hidden="true" /> A Closer view of Uttar
          Pradesh School Education
        </h1>
      </header>
      <HeroBandSection />
      <OverviewChartsSection />
      <Suspense
        fallback={
          <section className="inline-section" aria-busy="true">
            <h2>Explore indicators</h2>
            <p role="status">Loading indicators and comparison...</p>
          </section>
        }
      >
        <HomeDynamicSections searchParams={searchParams} />
      </Suspense>
      <section className="panel" aria-label="Data sources">
        <h2>Data sources</h2>
        <DataSources />
      </section>
    </div>
  );
}
