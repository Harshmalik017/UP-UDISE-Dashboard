"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowDown, ArrowUp, ChevronDown, TriangleAlert } from "lucide-react";
import {
  equityParameterMatches,
  equityParameters,
  equityThemeIcons,
} from "@/components/equity-theme-icons";
import type { MapDistrict } from "@/lib/dashboard-types";
import type { EquityPlanningIndicator } from "@/lib/equity-bottom-ten";
import {
  equityIndicatorColours,
  equityIndicatorMap,
} from "@/lib/equity-indicator-map";
import { equitySourceValue as sourceValue } from "@/lib/equity-value";
import {
  getDistrictBottomTenMembershipCounts,
  getDistrictBottomTenParameters,
} from "@/lib/equity-district-membership";
import { EquitySelect } from "@/components/equity-select";
import { AspirationalFlag, MapLegend } from "@/components/equity-map-legend";
import { EquityBenchmarkPills } from "@/components/equity-benchmark-pills";

type District = { district_id: string; canonical_label: string };
type FocusEvidenceConnector = {
  path: string;
  width: number;
  height: number;
  labelX: number;
  labelY: number;
  stacked: boolean;
};

function handleEvidenceScrollKeyDown(event: KeyboardEvent<HTMLElement>) {
  const current = event.currentTarget;
  const scrollTarget =
    getComputedStyle(current).overflowY === "visible"
      ? current.closest<HTMLElement>(".equity-focus-district-evidence")
      : current;
  if (
    !scrollTarget ||
    scrollTarget.scrollHeight <= scrollTarget.clientHeight ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  ) {
    return;
  }
  let nextScrollTop = scrollTarget.scrollTop;
  switch (event.key) {
    case "ArrowDown":
      nextScrollTop += 40;
      break;
    case "ArrowUp":
      nextScrollTop -= 40;
      break;
    case "PageDown":
      nextScrollTop += scrollTarget.clientHeight;
      break;
    case "PageUp":
      nextScrollTop -= scrollTarget.clientHeight;
      break;
    case "Home":
      nextScrollTop = 0;
      break;
    case "End":
      nextScrollTop = scrollTarget.scrollHeight;
      break;
    default:
      return;
  }
  event.preventDefault();
  event.stopPropagation();
  scrollTarget.scrollTop = nextScrollTop;
}

const priorityDistrictNames = [
  "Bahraich",
  "Siddharthnagar",
  "Pilibhit",
  "Balrampur",
  "Kannauj",
  "Kheri",
  "Sitapur",
  "Banda",
  "Shrawasti",
  "Amethi",
  "Bara Banki",
  "Sonbhadra",
  "Budaun",
  "Farrukhabad",
  "Chitrakoot",
] as const;

function MapLabels({
  districts,
  aspirational,
}: {
  districts: MapDistrict[];
  aspirational?: Set<string>;
}) {
  return (
    <g className="equity-on-map-labels" aria-hidden="true">
      {districts.map((district) => {
        const label = district.name;
        const words = label.split(" ");
        const split = Math.ceil(words.length / 2);
        const lines =
          label.length > 10 && words.length > 1
            ? [words.slice(0, split).join(" "), words.slice(split).join(" ")]
            : [label];
        return (
          <g key={district.id} data-district-id={district.id}>
            <text textAnchor="middle" dominantBaseline="central">
              {lines.map((line, index) => (
                <tspan
                  key={index}
                  x={district.label.x}
                  y={district.label.y + (index - (lines.length - 1) / 2) * 5}
                  textLength={line.length > 10 ? 22 : undefined}
                  lengthAdjust="spacingAndGlyphs"
                >
                  {line}
                </tspan>
              ))}
            </text>
            {aspirational?.has(district.id) && (
              <AspirationalFlag
                x={district.label.x - 5}
                y={district.label.y - (lines.length - 1) * 2 - 13}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

function MapValueTooltip({
  district,
  value,
  aspirational = false,
}: {
  district: MapDistrict | undefined;
  value: string;
  aspirational?: boolean;
}) {
  if (!district) return null;
  const x = Math.max(2, Math.min(425, district.label.x + 5));
  const y = Math.max(2, Math.min(470, district.label.y - 20));
  const text = `${district.name}: ${value}`;
  return (
    <g
      className="equity-map-value-tooltip"
      transform={`translate(${x} ${y})`}
      aria-hidden="true"
    >
      <rect width="83" height={aspirational ? 18 : 12} rx="3" />
      <text
        x="3"
        y="6"
        dominantBaseline="central"
        textLength={text.length > 30 ? 77 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {text}
      </text>
      {aspirational && (
        <text x="3" y="13" className="equity-tooltip-aspirational">
          Aspirational district
        </text>
      )}
    </g>
  );
}

export function EquityDistrictPlanning({
  districts,
  map,
  indicators,
  aspirationalIds,
}: {
  districts: District[];
  map: MapDistrict[] | null;
  indicators: EquityPlanningIndicator[];
  aspirationalIds: string[];
}) {
  const [selected, setSelected] = useState(0);
  const [selectedFocusDistrict, setSelectedFocusDistrict] = useState<
    string | null
  >(null);
  const [expandedFocusParameters, setExpandedFocusParameters] = useState<
    Set<string>
  >(() => new Set());
  const [focusEvidenceConnector, setFocusEvidenceConnector] =
    useState<FocusEvidenceConnector | null>(null);
  const [hoveredDistrict, setHoveredDistrict] = useState<{
    map: "discovery" | "focus";
    id: string;
  } | null>(null);
  const [focusedDistrict, setFocusedDistrict] = useState<{
    map: "discovery" | "focus";
    id: string;
  } | null>(null);
  const [factsheet, setFactsheet] = useState<{
    id: string;
  } | null>(null);
  const factsheetTrigger = useRef<HTMLElement | null>(null);
  const focusMapLayout = useRef<HTMLDivElement>(null);
  const focusEvidence = useRef<HTMLElement>(null);

  useEffect(() => {
    const layout = focusMapLayout.current;
    const evidence = focusEvidence.current;
    const district = layout?.querySelector<SVGGElement>(
      '.equity-focus-map-district[aria-pressed="true"]',
    );
    const mapScroller = layout?.querySelector<HTMLElement>(
      ".equity-focus-map-scroll",
    );
    const heading = evidence?.querySelector<HTMLElement>("h5");
    const table = evidence?.querySelector<HTMLElement>(
      ".equity-focus-district-table",
    );
    if (
      !selectedFocusDistrict ||
      !layout ||
      !evidence ||
      !district ||
      !mapScroller ||
      !heading
    ) {
      setFocusEvidenceConnector(null);
      return;
    }

    const updateConnector = () => {
      const layoutBounds = layout.getBoundingClientRect();
      const districtBounds = district.getBoundingClientRect();
      const mapBounds = mapScroller.getBoundingClientRect();
      const evidenceBounds = evidence.getBoundingClientRect();
      const headingBounds = heading.getBoundingClientRect();
      const tableBounds = table?.getBoundingClientRect();
      const visibleLeft = Math.max(districtBounds.left, mapBounds.left);
      const visibleRight = Math.min(districtBounds.right, mapBounds.right);
      if (visibleLeft >= visibleRight) {
        setFocusEvidenceConnector(null);
        return;
      }
      const stacked = window.matchMedia("(max-width: 72rem)").matches;
      const startX = stacked
        ? (visibleLeft + visibleRight) / 2 - layoutBounds.left
        : visibleRight - layoutBounds.left;
      const startY = stacked
        ? districtBounds.bottom - layoutBounds.top
        : districtBounds.top + districtBounds.height / 2 - layoutBounds.top;
      const endX = stacked
        ? evidenceBounds.left + evidenceBounds.width / 2 - layoutBounds.left
        : evidenceBounds.left - layoutBounds.left - 2;
      const endY = stacked
        ? (tableBounds?.top ?? headingBounds.top) - layoutBounds.top - 6
        : headingBounds.bottom - layoutBounds.top + 12;
      const bend = Math.max(
        32,
        Math.min(180, Math.abs(stacked ? endY - startY : endX - startX) / 2),
      );
      const path = stacked
        ? `M ${startX - 3.5} ${startY} C ${startX - 3.5} ${startY + bend}, ${endX - 1} ${endY - bend}, ${endX - 1} ${endY - 10} L ${endX - 5} ${endY - 10} L ${endX} ${endY} L ${endX + 5} ${endY - 10} L ${endX + 1} ${endY - 10} C ${endX + 1} ${endY - bend}, ${startX + 3.5} ${startY + bend}, ${startX + 3.5} ${startY} Z`
        : `M ${startX} ${startY - 3.5} C ${startX + bend} ${startY - 3.5}, ${endX - bend} ${endY - 1}, ${endX - 10} ${endY - 1} L ${endX - 10} ${endY - 5} L ${endX} ${endY} L ${endX - 10} ${endY + 5} L ${endX - 10} ${endY + 1} C ${endX - bend} ${endY + 1}, ${startX + bend} ${startY + 3.5}, ${startX} ${startY + 3.5} Z`;
      setFocusEvidenceConnector({
        path,
        width: layoutBounds.width,
        height: layoutBounds.height,
        labelX: stacked ? endX : endX - 14,
        labelY: stacked ? evidenceBounds.top - layoutBounds.top + 2 : endY + 10,
        stacked,
      });
    };

    const resizeObserver = new ResizeObserver(updateConnector);
    resizeObserver.observe(layout);
    resizeObserver.observe(evidence);
    resizeObserver.observe(heading);
    if (table) resizeObserver.observe(table);
    mapScroller.addEventListener("scroll", updateConnector);
    window.addEventListener("resize", updateConnector);
    updateConnector();

    return () => {
      resizeObserver.disconnect();
      mapScroller.removeEventListener("scroll", updateConnector);
      window.removeEventListener("resize", updateConnector);
    };
  }, [selectedFocusDistrict]);

  const indicator = indicators[selected];
  if (!indicator) {
    throw new Error("The selected Bottom10_Lists indicator is unavailable.");
  }
  const selectedParameter = equityParameters.find((parameter) =>
    equityParameterMatches(parameter, indicator),
  );
  if (!selectedParameter) {
    throw new Error(
      `Unknown equity parameter for indicator: ${indicator.code}.`,
    );
  }
  const districtById = new Map(
    districts.map((district) => [district.district_id, district]),
  );
  const rows = indicator.districtValues.map(({ district_id, value }) => {
    const district = districtById.get(district_id);
    if (!district) throw new Error(`Unknown equity district: ${district_id}.`);
    return { ...district, value };
  });
  const valueById = new Map(rows.map((row) => [row.district_id, row.value]));
  const scale = equityIndicatorMap(rows, indicator.worseWhen);
  const firstFocusIndicator = indicators[0];
  if (!firstFocusIndicator)
    throw new Error("The selected parameter map indicator is unavailable.");
  const focusParameter = equityParameters.find((parameter) =>
    equityParameterMatches(parameter, firstFocusIndicator),
  );
  if (!focusParameter)
    throw new Error(
      `Unknown equity parameter: ${firstFocusIndicator.parameter}.`,
    );
  const focusRows = getDistrictBottomTenMembershipCounts(indicators, districts);
  const focusValueById = new Map(
    focusRows.map((row) => [row.district_id, row.value]),
  );
  const focusScale = equityIndicatorMap(focusRows, "Higher");
  const focusScaleDescription = `Red indicates districts named in more of the ${indicators.length} source Bottom 10 lists; this count is not a composite score.`;
  const selectedFocusDistrictDetails = selectedFocusDistrict
    ? districtById.get(selectedFocusDistrict)
    : undefined;
  if (selectedFocusDistrict && !selectedFocusDistrictDetails) {
    throw new Error(`Unknown equity district: ${selectedFocusDistrict}.`);
  }
  const selectedFocusCount = selectedFocusDistrict
    ? focusValueById.get(selectedFocusDistrict)
    : undefined;
  if (selectedFocusDistrict && selectedFocusCount === undefined) {
    throw new Error(
      `Missing equity membership count: ${selectedFocusDistrict}.`,
    );
  }
  const selectedFocusColour =
    selectedFocusCount === undefined
      ? undefined
      : focusScale.colour(selectedFocusCount);
  if (selectedFocusDistrict && !selectedFocusColour) {
    throw new Error(`Missing equity map colour: ${selectedFocusDistrict}.`);
  }
  const sourceFocusDistrictParameters = selectedFocusDistrict
    ? getDistrictBottomTenParameters(indicators, selectedFocusDistrict)
    : [];
  const focusDistrictParameters = selectedFocusDistrict
    ? equityParameters.flatMap((parameter) => {
        const sourceGroup = sourceFocusDistrictParameters.find(
          ({ parameter: sourceParameter }) =>
            sourceParameter === (parameter.sourceParameter ?? parameter.title),
        );
        if (!sourceGroup) return [];
        const entries = sourceGroup.indicators.filter((entry) =>
          equityParameterMatches(parameter, {
            parameter: sourceGroup.parameter,
            code: entry.code,
          }),
        );
        return entries.length
          ? [{ parameter: parameter.title, indicators: entries }]
          : [];
      })
    : [];
  const focusDistrictMembershipCount = focusDistrictParameters.reduce(
    (total, { indicators: entries }) => total + entries.length,
    0,
  );
  const focusValueLabel = (districtId: string) => {
    const count = focusValueById.get(districtId);
    if (count === undefined) {
      throw new Error(`Missing equity membership count: ${districtId}.`);
    }
    return `${count} vulnerable out of ${indicators.length} indicators`;
  };
  const activeDistrict = (mapName: "discovery" | "focus") =>
    map?.find(
      ({ id }) =>
        id ===
        (hoveredDistrict?.map === mapName
          ? hoveredDistrict.id
          : focusedDistrict?.map === mapName
            ? focusedDistrict.id
            : null),
    );
  const activeDiscoveryDistrict = activeDistrict("discovery");
  const activeFocusDistrict = activeDistrict("focus");
  const selectedFocusMapDistrict = map?.find(
    ({ id }) => id === selectedFocusDistrict,
  );
  const aspirational = new Set(aspirationalIds);
  const prefix = useId().replace(/:/g, "");
  const pathId = (id: string) => `${prefix}-${id}`;
  const selectIndicator = (index: number) => {
    setSelected(index);
  };
  const selectParameter = (title: string) => {
    const parameter = equityParameters.find(
      (candidate) => candidate.title === title,
    );
    if (!parameter) {
      throw new Error(`Unknown equity parameter: ${title}.`);
    }
    const index = indicators.findIndex((entry) =>
      equityParameterMatches(parameter, entry),
    );
    if (index < 0) {
      throw new Error(`No indicators are available for ${title}.`);
    }
    selectIndicator(index);
  };
  const toggleFocusParameter = (parameter: string) => {
    setExpandedFocusParameters((current) => {
      const next = new Set(current);
      if (next.has(parameter)) {
        next.delete(parameter);
      } else {
        next.add(parameter);
      }
      return next;
    });
  };
  return (
    <section
      className="stack equity-district-planning"
      aria-labelledby="district-planning-title"
    >
      {map && (
        <svg className="equity-map-definitions" aria-hidden="true">
          <defs>
            <pattern
              id={`${prefix}-no-data`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="6" fill="#e2e2e6" />
              <path d="M0 6L6 0" stroke="#6b7280" />
            </pattern>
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
      <section
        className={`panel stack equity-focus-maps equity-headed-panel equity-theme-${focusParameter.icon}`}
        id="equity-recommendations"
        aria-labelledby="equity-focus-title"
      >
        <h3 id="equity-focus-title" className="equity-card-heading">
          District frequency across {indicators.length} Bottom 10 lists
        </h3>
        {map ? (
          <div className="equity-focus-map-layout" ref={focusMapLayout}>
            <div className="equity-map-toolbar">
              <MapLegend
                scale={focusScale}
                showAspirational
                redEndLabel="More frequent"
                redEndDescription={focusScaleDescription}
                legendLabel="Bottom 10 list frequency legend"
              />
              <Dialog.Root>
                <Dialog.Trigger className="control equity-focus-indicators-trigger">
                  View all {indicators.length} indicators
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Backdrop className="drawer-backdrop" />
                  <Dialog.Popup className="indicator-dialog stack equity-focus-indicators-dialog">
                    <div className="equity-focus-indicators-header">
                      <div>
                        <Dialog.Title className="text-panel-heading">
                          All {indicators.length} indicators
                        </Dialog.Title>
                        <Dialog.Description>
                          Units inferred from source headings
                        </Dialog.Description>
                      </div>
                      <Dialog.Close className="control dialog-close">
                        Close
                      </Dialog.Close>
                    </div>
                    {equityParameters.map((parameter) => {
                      const { title, displayTitle, icon } = parameter;
                      const entries = indicators.filter((entry) =>
                        equityParameterMatches(parameter, entry),
                      );
                      const Icon = equityThemeIcons[icon];
                      const sources = [
                        ...new Set(entries.map((entry) => entry.sourceLabel)),
                      ];
                      return (
                        <section
                          key={title}
                          className={`equity-focus-indicators-group equity-theme-${icon}`}
                          aria-labelledby={`${prefix}-all-${icon}`}
                        >
                          <div className="equity-focus-indicators-group-heading">
                            <div className="equity-focus-section-title">
                              <h3
                                id={`${prefix}-all-${icon}`}
                                className="equity-focus-parameter-name"
                              >
                                <Icon size={18} aria-hidden="true" />
                                {displayTitle}
                              </h3>
                              <span className="equity-focus-sources">
                                Source{sources.length > 1 ? "s" : ""}:{" "}
                                {sources.join(" · ")}
                              </span>
                            </div>
                            <span className="equity-focus-indicator-count">
                              {entries.length}{" "}
                              {entries.length === 1
                                ? "indicator"
                                : "indicators"}
                            </span>
                          </div>
                          <ul className="equity-focus-indicators-list">
                            {entries.map((entry) => {
                              const DirectionIcon =
                                entry.worseWhen === "Higher"
                                  ? ArrowUp
                                  : ArrowDown;
                              return (
                                <li
                                  key={entry.code}
                                  data-indicator-code={entry.code}
                                >
                                  <div className="equity-focus-indicator-heading">
                                    <strong>{entry.title}</strong>
                                    {sources.length > 1 && (
                                      <span className="equity-focus-sources">
                                        Source: {entry.sourceLabel}
                                      </span>
                                    )}
                                  </div>
                                  <EquityBenchmarkPills
                                    indicator={entry}
                                    compact
                                  />
                                  <div className="equity-focus-indicator-pills">
                                    <span className="equity-focus-worse-pill">
                                      <DirectionIcon
                                        size={12}
                                        aria-hidden="true"
                                      />
                                      Worse when: {entry.worseWhen}
                                    </span>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </section>
                      );
                    })}
                  </Dialog.Popup>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
            <div
              className="equity-focus-map-scroll"
              role="region"
              aria-label="Bottom 10 list frequency map; scroll horizontally on smaller screens"
              tabIndex={0}
            >
              <svg
                viewBox="0 0 510 490"
                className="equity-theme-map equity-focus-value-map"
                role="group"
                aria-label={`District counts across ${indicators.length} source Bottom 10 lists. Select a district to show its list memberships.`}
              >
                {map.map((district) => {
                  if (!focusValueById.has(district.id))
                    throw new Error(`Missing equity district: ${district.id}.`);
                  const value = focusValueById.get(district.id)!;
                  const description = `${district.name}: ${focusValueLabel(district.id)}${aspirational.has(district.id) ? "; aspirational district" : ""}`;
                  return (
                    <g
                      key={district.id}
                      className="equity-focus-map-district"
                      data-district-id={district.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={selectedFocusDistrict === district.id}
                      aria-label={`${description}; select to show this district's source-listed most vulnerable indicators`}
                      onClick={() => setSelectedFocusDistrict(district.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedFocusDistrict(district.id);
                        }
                      }}
                      onMouseEnter={() =>
                        setHoveredDistrict({ map: "focus", id: district.id })
                      }
                      onMouseLeave={() => setHoveredDistrict(null)}
                      onFocus={() =>
                        setFocusedDistrict({ map: "focus", id: district.id })
                      }
                      onBlur={() => setFocusedDistrict(null)}
                    >
                      <use
                        href={`#${pathId(district.id)}`}
                        className="equity-map-district"
                        style={{
                          fill:
                            focusScale.colour(value) ??
                            `url(#${prefix}-no-data)`,
                        }}
                      />
                    </g>
                  );
                })}
                <MapLabels districts={map} aspirational={aspirational} />
                {activeFocusDistrict &&
                  activeFocusDistrict.id !== selectedFocusDistrict && (
                    <MapValueTooltip
                      district={activeFocusDistrict}
                      value={focusValueLabel(activeFocusDistrict.id)}
                      aspirational={aspirational.has(activeFocusDistrict.id)}
                    />
                  )}
              </svg>
            </div>
            {focusEvidenceConnector &&
              selectedFocusColour &&
              selectedFocusMapDistrict && (
                <>
                  <svg
                    className="equity-focus-evidence-connector"
                    viewBox={`0 0 ${focusEvidenceConnector.width} ${focusEvidenceConnector.height}`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d={focusEvidenceConnector.path}
                      style={{ fill: selectedFocusColour }}
                    />
                  </svg>
                  <span
                    className={`equity-focus-evidence-label${focusEvidenceConnector.stacked ? " is-stacked" : ""}`}
                    style={{
                      left: focusEvidenceConnector.labelX,
                      top: focusEvidenceConnector.labelY,
                    }}
                    aria-hidden="true"
                  >
                    {selectedFocusMapDistrict.name}:{" "}
                    {focusValueLabel(selectedFocusMapDistrict.id)}
                  </span>
                </>
              )}
            {selectedFocusDistrictDetails ? (
              <section
                className="equity-focus-district-evidence"
                ref={focusEvidence}
                aria-labelledby="equity-focus-district-title"
                tabIndex={0}
                onKeyDown={handleEvidenceScrollKeyDown}
              >
                <h5
                  id="equity-focus-district-title"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <span className="equity-focus-district-title-text">
                    <strong>
                      {selectedFocusDistrictDetails.canonical_label}
                    </strong>
                    <button
                      type="button"
                      className="equity-focus-factsheet-button"
                      aria-label={`Open ${selectedFocusDistrictDetails.canonical_label} factsheet dialog`}
                      onClick={(event) => {
                        factsheetTrigger.current = event.currentTarget;
                        setFactsheet({
                          id: selectedFocusDistrictDetails.district_id,
                        });
                      }}
                    >
                      Open Factsheet
                    </button>
                  </span>
                  <span className="equity-focus-district-subtitle">
                    Most vulnerable indicators
                  </span>
                  <span
                    className="equity-focus-district-count"
                    title="Source Bottom 10 list memberships"
                  >
                    {focusDistrictMembershipCount} of {indicators.length}
                  </span>
                </h5>
                {focusDistrictParameters.length > 0 ? (
                  <div
                    className="table-scroll equity-focus-district-table"
                    role="region"
                    aria-label={`${selectedFocusDistrictDetails.canonical_label} vulnerable indicators`}
                    tabIndex={0}
                    onKeyDown={handleEvidenceScrollKeyDown}
                  >
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Parameter</th>
                          <th scope="col">Most vulnerable indicators</th>
                        </tr>
                      </thead>
                      <tbody>
                        {focusDistrictParameters.map(
                          ({ parameter, indicators: entries }) => {
                            const parameterDetails = equityParameters.find(
                              ({ title }) => title === parameter,
                            );
                            if (!parameterDetails) {
                              throw new Error(
                                `Unknown equity parameter: ${parameter}.`,
                              );
                            }
                            const Icon =
                              equityThemeIcons[parameterDetails.icon];
                            const cardsId = pathId(
                              `focus-cards-${parameterDetails.icon}`,
                            );
                            const isExpanded =
                              expandedFocusParameters.has(parameter);
                            const sources = [
                              ...new Set(
                                entries.map(({ sourceLabel }) =>
                                  sourceLabel.replace(/ \(derived\)$/, ""),
                                ),
                              ),
                            ];
                            return (
                              <tr
                                key={parameter}
                                className={`equity-theme-${parameterDetails.icon}`}
                              >
                                <th scope="row">
                                  <button
                                    type="button"
                                    className="equity-focus-group-toggle"
                                    aria-expanded={isExpanded}
                                    aria-controls={cardsId}
                                    onClick={() =>
                                      toggleFocusParameter(parameter)
                                    }
                                  >
                                    <span className="equity-focus-parameter-name">
                                      <Icon size={16} aria-hidden="true" />
                                      <span>
                                        {parameterDetails.displayTitle}
                                      </span>
                                    </span>
                                    <span className="equity-focus-group-actions">
                                      <span className="equity-focus-indicator-count">
                                        {entries.length}{" "}
                                        {entries.length === 1
                                          ? "indicator"
                                          : "indicators"}
                                      </span>
                                      <span className="equity-focus-sources">
                                        Source{sources.length > 1 ? "s" : ""}:{" "}
                                        {sources.map((source, index) => (
                                          <span key={source}>
                                            {index > 0 && " · "}
                                            {source}
                                          </span>
                                        ))}
                                      </span>
                                      <span className="equity-focus-group-chevron-circle">
                                        <ChevronDown
                                          className="equity-focus-group-chevron"
                                          size={16}
                                          aria-hidden="true"
                                        />
                                      </span>
                                    </span>
                                  </button>
                                </th>
                                <td id={cardsId} hidden={!isExpanded}>
                                  <ul>
                                    {entries.map((entry) => {
                                      const DirectionIcon =
                                        entry.worseWhen === "Higher"
                                          ? ArrowUp
                                          : ArrowDown;
                                      return (
                                        <li key={entry.code}>
                                          <strong
                                            className="equity-focus-indicator-title"
                                            title={entry.title}
                                          >
                                            {entry.title}
                                          </strong>
                                          <EquityBenchmarkPills
                                            indicator={entry}
                                            compact
                                            district={{
                                              name: selectedFocusDistrictDetails.canonical_label,
                                              value: entry.value,
                                            }}
                                          />
                                          <div className="equity-focus-indicator-pills">
                                            <span className="equity-focus-worse-pill">
                                              <DirectionIcon
                                                size={12}
                                                aria-hidden="true"
                                              />
                                              Worse when: {entry.worseWhen}
                                            </span>
                                          </div>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </td>
                              </tr>
                            );
                          },
                        )}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p>
                    This district is not named in the displayed parameter Bottom
                    10 lists; this does not establish an absence of need.
                  </p>
                )}
              </section>
            ) : (
              <p className="equity-map-notice equity-focus-select-notice">
                Select a district on the map or below to view its vulnerable
                indicators.
              </p>
            )}
            <section
              className="equity-focus-priorities"
              aria-labelledby="equity-priority-title"
            >
              <div className="equity-priority-heading equity-card-heading">
                <h3 id="equity-priority-title">
                  Districts most often in the bottom ten
                </h3>
              </div>
              <ul
                className="equity-priority-pills"
                aria-label="Priority districts"
              >
                {priorityDistrictNames.map((name) => {
                  const district = districts.find(
                    ({ canonical_label }) => canonical_label === name,
                  );
                  if (!district)
                    throw new Error(`Unknown priority district: ${name}`);
                  const isAspirational = aspirational.has(district.district_id);
                  return (
                    <li key={district.district_id}>
                      <button
                        type="button"
                        aria-label={`${district.canonical_label}${isAspirational ? "; aspirational district" : ""}; show its parameter memberships`}
                        aria-pressed={
                          selectedFocusDistrict === district.district_id
                        }
                        onClick={() =>
                          setSelectedFocusDistrict(district.district_id)
                        }
                      >
                        {district.canonical_label}
                        {isAspirational && <AspirationalFlag />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        ) : (
          <p className="notice">Map unavailable.</p>
        )}
        {map && (
          <p className="equity-map-scroll-hint">
            Scroll horizontally to see the full map.
          </p>
        )}
      </section>
      <div id="districts" className="panel stack equity-headed-panel">
        <h2 id="district-planning-title" className="equity-card-heading">
          Explore Uttar Pradesh districts
        </h2>
        <div className="equity-bottom-ten-filters">
          <EquitySelect
            label="Select parameter"
            value={selectedParameter.title}
            onValueChange={selectParameter}
            options={equityParameters.map(({ title, displayTitle }) => ({
              value: title,
              label: displayTitle,
            }))}
          />
          <EquitySelect
            label="Select indicator"
            value={String(selected)}
            onValueChange={(value) => selectIndicator(Number(value))}
            options={indicators.flatMap((entry, index) =>
              equityParameterMatches(selectedParameter, entry)
                ? [
                    {
                      value: String(index),
                      label: entry.title,
                    },
                  ]
                : [],
            )}
          />
        </div>
        <article className="equity-bottom-ten-card">
          <div className="equity-map-toolbar">
            <p className="equity-map-notice">
              Select a district on the map to open its factsheet, or select a
              parameter and indicator to update the map and ranking.
            </p>
            <MapLegend scale={scale} showAspirational />
          </div>
          <div
            className="district-discovery-scroll"
            role="region"
            aria-label="District map and ranking; scroll horizontally on smaller screens"
            tabIndex={0}
          >
            <div className={`equity-map-canvas${map ? "" : " is-unavailable"}`}>
              {map ? (
                <svg
                  viewBox="0 0 680 490"
                  className="district-discovery-map"
                  role="group"
                  aria-label={`Uttar Pradesh district values for ${indicator.title}. Select a district to open its factsheet.`}
                >
                  {map.map((district) => {
                    if (!valueById.has(district.id))
                      throw new Error(
                        `Missing equity district: ${district.id}.`,
                      );
                    const value = valueById.get(district.id)!;
                    const isAspirational = aspirational.has(district.id);
                    const description = `${district.name}: ${sourceValue(value, indicator.unit)}${isAspirational ? "; aspirational district" : ""}; open factsheet`;
                    return (
                      <a
                        key={district.id}
                        href={`/districts/${district.id}`}
                        className="district-map-link equity-discovery-link"
                        aria-label={description}
                        onClick={(event) => {
                          if (
                            event.button !== 0 ||
                            event.metaKey ||
                            event.ctrlKey ||
                            event.shiftKey ||
                            event.altKey
                          )
                            return;
                          event.preventDefault();
                          factsheetTrigger.current = event.currentTarget;
                          setFactsheet({
                            id: district.id,
                          });
                        }}
                        onMouseEnter={() =>
                          setHoveredDistrict({
                            map: "discovery",
                            id: district.id,
                          })
                        }
                        onMouseLeave={() => setHoveredDistrict(null)}
                        onFocus={() =>
                          setFocusedDistrict({
                            map: "discovery",
                            id: district.id,
                          })
                        }
                        onBlur={() => setFocusedDistrict(null)}
                      >
                        <use
                          href={`#${pathId(district.id)}`}
                          style={{
                            fill:
                              scale.colour(value) ?? `url(#${prefix}-no-data)`,
                          }}
                        />
                      </a>
                    );
                  })}
                  <MapLabels districts={map} aspirational={aspirational} />
                  {activeDiscoveryDistrict && (
                    <MapValueTooltip
                      district={activeDiscoveryDistrict}
                      value={sourceValue(
                        valueById.get(activeDiscoveryDistrict.id)!,
                        indicator.unit,
                      )}
                      aspirational={aspirational.has(
                        activeDiscoveryDistrict.id,
                      )}
                    />
                  )}
                </svg>
              ) : (
                <p className="notice">The district map is unavailable.</p>
              )}
              <div
                className="equity-map-overlay"
                role="region"
                aria-label="District ranking"
                tabIndex={0}
              >
                <section
                  className="stack equity-bottom-ten-ranking"
                  aria-labelledby="equity-bottom-ten-title"
                >
                  <div className="equity-card-heading equity-bottom-ten-heading">
                    <h3 id="equity-bottom-ten-title">
                      Bottom 15 districts: {indicator.title}
                    </h3>
                    <div className="equity-bottom-ten-pills">
                      <p
                        className="source-pill"
                        title={`Equity analysis: Bottom10_Lists row ${indicator.sourceRow}; values: ${indicator.sourceSheet}. Cached secondary-source values; units inferred from source headings, not all independently reconciled. Ranking excludes missing values and orders ties by district name.`}
                      >
                        <strong>
                          Source: {indicator.sourceLabel} · inferred units
                        </strong>
                        <span className="sr-only">
                          {" "}
                          Units are inferred from source headings; values are
                          cached secondary-source values and not all
                          independently reconciled. Ranking excludes missing
                          values and orders ties by district name.
                        </span>
                      </p>
                      <p className="equity-caution-pill">
                        <TriangleAlert size={18} aria-hidden="true" />
                        <strong>Worse when:</strong> {indicator.worseWhen}
                      </p>
                      <EquityBenchmarkPills indicator={indicator} />
                    </div>
                  </div>
                  <div
                    className="table-scroll"
                    role="region"
                    aria-labelledby="equity-bottom-ten-title"
                    tabIndex={0}
                  >
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Rank</th>
                          <th scope="col">District</th>
                          <th scope="col">Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scale.bottomFifteen.map(
                          ({ district_id, canonical_label, value }, index) => (
                            <tr
                              key={district_id}
                              style={{
                                backgroundColor:
                                  scale.colour(value) ?? undefined,
                                color:
                                  scale.colour(value) ===
                                  equityIndicatorColours[2]
                                    ? "#fff"
                                    : "#2d211c",
                              }}
                            >
                              <td>{index + 1}</td>
                              <th scope="row">{canonical_label}</th>
                              <td>{sourceValue(value, indicator.unit)}</td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </div>
          </div>
          {map && (
            <p className="equity-map-scroll-hint">
              Scroll the map horizontally to see the ranking.
            </p>
          )}
        </article>
      </div>
      <Dialog.Root
        open={factsheet !== null}
        onOpenChange={(open) => {
          if (!open) setFactsheet(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="drawer-backdrop" />
          <Dialog.Popup
            className="district-factsheet-dialog"
            finalFocus={() => {
              factsheetTrigger.current?.focus();
              return false;
            }}
          >
            <header className="district-factsheet-dialog-header">
              <Dialog.Title>District factsheet</Dialog.Title>
              <Dialog.Close className="control dialog-close">
                Close
              </Dialog.Close>
            </header>
            {factsheet && (
              <iframe
                title="District factsheet"
                src={`/districts/${factsheet.id}/dialog`}
                onLoad={(event) => {
                  const frameDocument = event.currentTarget.contentDocument;
                  if (!frameDocument) return;
                  frameDocument.addEventListener("keydown", (keyEvent) => {
                    if (
                      keyEvent.key === "Escape" &&
                      !keyEvent.defaultPrevented &&
                      !frameDocument.querySelector('[role="dialog"]')
                    )
                      setFactsheet(null);
                  });
                }}
              />
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
