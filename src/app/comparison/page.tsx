import { Suspense } from "react";
import { ComparisonPanel } from "@/components/comparison-panel";
import type { Query } from "@/lib/dashboard-types";
import { ArrowLeftRight } from "lucide-react";

async function Content({ searchParams }: { searchParams: Promise<Query> }) {
  return <ComparisonPanel query={await searchParams} />;
}

export default function ComparisonPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return (
    <div className="stack">
      <header>
        <p className="eyebrow">Uttar Pradesh</p>
        <h1>
          <ArrowLeftRight size={26} aria-hidden="true" /> Compare districts
        </h1>
        <p>Choose up to four districts. Add Uttar Pradesh as a reference.</p>
      </header>
      <Suspense fallback={<p role="status">Loading comparison...</p>}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
