import Link from "next/link";
import { BookOpen } from "lucide-react";
import { TOPICS } from "@/lib/catalogue";
import { TOPIC_ICONS } from "./topic-icons";
import { AnalyticsPanel } from "./analytics-panel";
import type { Query } from "@/lib/dashboard-types";

export function InlineIndicators({
  activeTopic,
  query,
  actionPath = "/",
  lockedArea,
  preservedParams = [],
}: {
  activeTopic: string;
  query: Query;
  actionPath?: string;
  lockedArea?: string;
  preservedParams?: [string, string][];
}) {
  return (
    <section
      id="indicators"
      className="inline-section"
      aria-labelledby="indicators-heading"
    >
      <div className="heading-actions">
        <div>
          <h2 id="indicators-heading">
            <BookOpen size={20} aria-hidden="true" /> Explore indicators
          </h2>
          <p className="source-note">
            Data source:{" "}
            <a
              href="https://udiseplus.gov.in/"
              target="_blank"
              rel="noreferrer"
            >
              UDISE+ portal
            </a>{" "}
            (supplied workbooks, including supplementary source tables).
          </p>
        </div>
      </div>

      <nav aria-label="Indicator topics" className="topic-tabs-list">
        {TOPICS.map(([slug, label]) => {
          const Icon = TOPIC_ICONS[slug];
          const isActive = slug === activeTopic;
          return (
            <Link
              key={slug}
              href={`${actionPath}?${new URLSearchParams([...preservedParams, ["view", "indicators"], ["topic", slug]])}#indicators`}
              scroll={false}
              className="topic-tab"
              aria-current={isActive ? "true" : undefined}
            >
              <Icon size={16} aria-hidden="true" /> {label}
            </Link>
          );
        })}
      </nav>

      <AnalyticsPanel
        domain={activeTopic}
        query={query}
        actionPath={actionPath}
        lockedArea={lockedArea}
        preservedParams={preservedParams}
      />
    </section>
  );
}
