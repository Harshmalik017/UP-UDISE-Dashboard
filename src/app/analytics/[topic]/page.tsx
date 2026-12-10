import Link from "next/link";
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

export default async function AnalyticsPage({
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
        <p>
          Data source: <a href="https://udiseplus.gov.in/">UDISE+ portal</a>{" "}
          (supplied workbooks, including supplementary source tables).
        </p>
      </header>
      <nav aria-label="Indicator topics" className="topic-tabs-list">
        {ANALYTICS_TOPICS.map(([slug, label]) => {
          const Icon = TOPIC_ICONS[slug];
          return (
            <Link
              key={slug}
              href={`/analytics/${slug}`}
              className="topic-tab"
              aria-current={slug === topic ? "true" : undefined}
            >
              <Icon size={16} aria-hidden="true" /> {label}
            </Link>
          );
        })}
      </nav>
      <Suspense fallback={<p role="status">Loading indicators...</p>}>
        <Content topic={topic} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
