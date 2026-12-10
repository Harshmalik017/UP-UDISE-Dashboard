import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AnalyticsPanel } from "@/components/analytics-panel";
import { ANALYTICS_TOPICS } from "@/lib/catalogue";
import type { Query } from "@/lib/dashboard-types";
import { TOPIC_ICONS } from "@/components/topic-icons";

export function generateStaticParams() {
  return ANALYTICS_TOPICS.map(([topic]) => ({ topic }));
}

async function Content({
  topic,
  searchParams,
}: {
  topic: string;
  searchParams: Promise<Query>;
}) {
  return (
    <AnalyticsPanel
      domain={topic}
      query={await searchParams}
      actionPath={`/analytics/${topic}`}
    />
  );
}

async function AnalyticsContent({
  params,
  searchParams,
}: {
  params: Promise<{ topic: string }>;
  searchParams: Promise<Query>;
}) {
  const { topic } = await params;
  const entry = ANALYTICS_TOPICS.find(([slug]) => slug === topic);
  if (!entry) notFound();
  const TopicIcon = TOPIC_ICONS[entry[0]];
  return (
    <div className="stack">
      <header>
        <p className="eyebrow">Uttar Pradesh</p>
        <h1>
          <TopicIcon size={26} aria-hidden="true" /> {entry[1]}
        </h1>
      </header>
      <Suspense fallback={<p role="status">Loading indicators...</p>}>
        <Content topic={topic} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

export default function AnalyticsPage(props: PageProps<"/analytics/[topic]">) {
  return (
    <Suspense
      fallback={
        <div className="stack">
          <header>
            <p className="eyebrow">Uttar Pradesh</p>
            <h1>Indicators</h1>
          </header>
          <p role="status">Loading indicators...</p>
        </div>
      }
    >
      <AnalyticsContent {...props} />
    </Suspense>
  );
}
