"use client";

import { useId, useState } from "react";
import { Target } from "lucide-react";
import {
  equityThemeIcons,
  type EquityThemeIcon,
} from "@/components/equity-theme-icons";
import type { MapDistrict } from "@/lib/dashboard-types";

type District = { district_id: string; canonical_label: string };
type Recommendation = {
  title: string;
  icon: EquityThemeIcon;
  action: string;
  groups: { label: string; districtIds: string[] }[];
};

export function EquityDistrictPlanning({
  districts,
  map,
  recommendations,
}: {
  districts: District[];
  map: MapDistrict[] | null;
  recommendations: Recommendation[];
}) {
  const [selectedId, setSelectedId] = useState("");
  const prefix = useId().replace(/:/g, "");
  const selected = districts.find(
    ({ district_id }) => district_id === selectedId,
  );
  const namedIds = new Set(
    recommendations.flatMap((recommendation) =>
      recommendation.groups.flatMap((group) => group.districtIds),
    ),
  );
  const matches = recommendations.flatMap((recommendation) => {
    const groups = recommendation.groups.filter((group) =>
      group.districtIds.includes(selectedId),
    );
    return groups.length ? [{ ...recommendation, groups }] : [];
  });
  const pathId = (id: string) => `${prefix}-${id}`;

  function chooseFromTheme(id: string) {
    setSelectedId(id);
    document.getElementById("district-recommendation-result")?.scrollIntoView({
      block: "start",
    });
  }

  return (
    <section
      className="stack equity-district-planning"
      aria-labelledby="district-planning-title"
    >
      {map && (
        <svg className="equity-map-definitions" aria-hidden="true">
          <defs>
            {map.map((district) => (
              <path
                id={pathId(district.id)}
                key={district.id}
                d={district.path}
                fillRule="evenodd"
              />
            ))}
          </defs>
        </svg>
      )}
      <div className="panel stack">
        <div className="equity-district-heading">
          <h2 id="district-planning-title">Plan by district</h2>
          <label className="equity-district-select">
            Select district
            <select
              value={selectedId}
              onChange={(event) => setSelectedId(event.currentTarget.value)}
            >
              <option value="">Choose a district</option>
              {districts.map((district) => (
                <option key={district.district_id} value={district.district_id}>
                  {district.canonical_label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="equity-planning-layout">
          <div>
            {map ? (
              <svg
                viewBox="0 0 510 490"
                className="equity-planning-map"
                role="group"
                aria-label="Select a district of Uttar Pradesh"
              >
                {map.map((district) => (
                  <use
                    key={district.id}
                    href={`#${pathId(district.id)}`}
                    className={`equity-map-district${namedIds.has(district.id) ? " is-named" : ""}${selectedId === district.id ? " is-selected" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${district.name}${namedIds.has(district.id) ? ", named in a theme" : ", not named in the displayed themes"}`}
                    aria-pressed={selectedId === district.id}
                    onClick={() => setSelectedId(district.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedId(district.id);
                      }
                    }}
                  >
                    <title>{`${district.name}${namedIds.has(district.id) ? " — named in a displayed theme" : " — not named in displayed themes"}`}</title>
                  </use>
                ))}
              </svg>
            ) : (
              <p className="notice">
                The map is unavailable. Use the district list to view
                recommendations.
              </p>
            )}
          </div>
          <div
            id="district-recommendation-result"
            className="equity-district-result"
            aria-live="polite"
          >
            {!selected ? (
              <p>
                Choose a district to see its highlighted themes and proposed
                actions.
              </p>
            ) : (
              <>
                <div className="equity-district-result-heading">
                  <h3>{selected.canonical_label}</h3>
                  <span className="equity-district-count">
                    {matches.length}{" "}
                    {matches.length === 1
                      ? "Recommendation"
                      : "Recommendations"}
                  </span>
                </div>
                {matches.length ? (
                  <div className="equity-district-actions">
                    {matches.map(({ title, icon, action, groups }) => {
                      const Icon = equityThemeIcons[icon];
                      return (
                        <article
                          key={title}
                          className={`equity-district-action equity-theme-${icon}`}
                        >
                          <h4>
                            <Icon size={19} aria-hidden="true" />
                            {title}
                          </h4>
                          <p>
                            <strong>Listed under:</strong>{" "}
                            {groups.map(({ label }) => label).join("; ")}
                          </p>
                          <p>{action}</p>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <p>
                    No district-specific focus is named in the displayed theme
                    summaries for this district. This does not mean there are no
                    needs or recommendations in the complete sources.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="panel stack">
        <div>
          <h2
            id="equity-recommendations"
            className="equity-theme-section-heading"
          >
            <Target size={22} aria-hidden="true" /> Recommendations by equity
            theme
          </h2>
        </div>
        <div className="equity-theme-maps">
          {recommendations.map((recommendation) => {
            const ids = new Set(
              recommendation.groups.flatMap((group) => group.districtIds),
            );
            const names = districts
              .filter(({ district_id }) => ids.has(district_id))
              .map(({ canonical_label }) => canonical_label);
            const Icon = equityThemeIcons[recommendation.icon];
            return (
              <article
                className={`equity-theme-map-card equity-theme-${recommendation.icon}`}
                key={recommendation.title}
              >
                <div className="equity-theme-card-heading">
                  <h3>
                    <Icon size={20} aria-hidden="true" />
                    {recommendation.title}
                  </h3>
                  <span
                    className="equity-district-count"
                    aria-label={`${ids.size} districts named in displayed focus lists`}
                  >
                    District: {ids.size}
                  </span>
                </div>
                <p className="equity-theme-action">{recommendation.action}</p>
                {map ? (
                  <svg
                    viewBox="0 0 510 490"
                    className="equity-theme-map"
                    aria-hidden="true"
                  >
                    {map.map((district) => (
                      <use
                        key={district.id}
                        href={`#${pathId(district.id)}`}
                        className={`equity-map-district${ids.has(district.id) ? " is-named" : ""}${selectedId === district.id ? " is-selected" : ""}`}
                        onClick={() => chooseFromTheme(district.id)}
                      >
                        <title>{district.name}</title>
                      </use>
                    ))}
                  </svg>
                ) : (
                  <p className="notice">Map unavailable.</p>
                )}
                <ul
                  className="equity-district-pills"
                  aria-label={`Districts named for ${recommendation.title}`}
                >
                  {names.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="heading-hint">
          Source: owner-supplied December 2026 equity analysis and AWP&amp;B
          recommendations. Some measures are proxies; source gaps, different
          reference periods and unverified PAB figures remain. Boundaries are
          illustrative and not certified official. Each map highlights the
          districts named in its displayed focus lists; other districts are not
          assessed by this display. Actions are theme-level proposals, not
          district-specific government decisions.
        </p>
      </div>
    </section>
  );
}
