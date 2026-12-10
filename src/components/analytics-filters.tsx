"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { ANALYTICS_TOPICS } from "@/lib/catalogue";

export type AnalyticsCategory = {
  id: string;
  label: string;
  sheet: string;
  workbook: string;
  statePeriods: string[];
  districtPeriods: string[];
  districtsByPeriod: Record<string, string[]>;
};

export function AnalyticsFilters({
  categories,
  initialTable,
  initialType,
  initialPeriod,
  initialArea,
  names,
  actionPath,
  resetHref,
  formParams,
  lockedArea,
  topic,
}: {
  categories: AnalyticsCategory[];
  initialTable: string;
  initialType: string;
  initialPeriod: string;
  initialArea: string;
  names: Record<string, string>;
  actionPath: string;
  resetHref: string;
  formParams: Record<string, string>;
  lockedArea?: string;
  topic?: string;
}) {
  const router = useRouter();
  const [tableId, setTableId] = useState(initialTable);
  const [reportType, setReportType] = useState(initialType);
  const [period, setPeriod] = useState(initialPeriod);
  const [area, setArea] = useState(initialArea);
  const category = categories.find((item) => item.id === tableId)!;
  const periodsFor = (item: AnalyticsCategory, type: string) =>
    type === "district" ? item.districtPeriods : item.statePeriods;
  function selectCategory(next: AnalyticsCategory, type: string) {
    const options = periodsFor(next, type);
    const nextPeriod = options.includes(period) ? period : options.at(-1)!;
    setTableId(next.id);
    setReportType(type);
    setPeriod(nextPeriod);
    setArea(
      type === "district" && next.districtsByPeriod[nextPeriod]?.includes(area)
        ? area
        : type === "district"
          ? "districts"
          : "up",
    );
  }

  const eligible = categories.filter(
    (item) => periodsFor(item, reportType).length > 0,
  );
  const available = [...new Set(eligible.map((item) => item.sheet))].map(
    (sheet) =>
      eligible.find((item) => item.sheet === sheet && item.id === tableId) ??
      eligible.find(
        (item) =>
          item.sheet === sheet &&
          item.workbook === (reportType === "state" ? "WB-IN" : "WB-UP"),
      ) ??
      eligible.find((item) => item.sheet === sheet)!,
  );
  const periods = periodsFor(category, reportType);
  const districtIds = category.districtsByPeriod[period] ?? [];
  const categoryFilter = topic ? (
    <label>
      Category
      <select
        value={topic}
        onChange={(event) => router.push(`/analytics/${event.target.value}`)}
      >
        {ANALYTICS_TOPICS.map(([slug, label]) => (
          <option key={slug} value={slug}>
            {label}
          </option>
        ))}
      </select>
    </label>
  ) : null;
  const indicatorsFilter = (
    <label>
      Indicators
      <select
        name="table"
        value={tableId}
        onChange={(event) =>
          selectCategory(
            categories.find((item) => item.id === event.target.value)!,
            reportType,
          )
        }
      >
        {available.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
  const reportTypeFilter = lockedArea ? (
    <input type="hidden" name="report" value="district" />
  ) : (
    <label>
      Report Type
      <select
        name="report"
        value={reportType}
        onChange={(event) => {
          const type = event.target.value;
          const options = categories.filter(
            (item) => periodsFor(item, type).length > 0,
          );
          selectCategory(
            options.find(
              (item) =>
                item.sheet === category.sheet &&
                item.workbook === (type === "state" ? "WB-IN" : "WB-UP"),
            ) ??
              options.find((item) => item.sheet === category.sheet) ??
              options[0],
            type,
          );
        }}
      >
        {categories.some((item) => item.statePeriods.length > 0) && (
          <option value="state">State</option>
        )}
        {categories.some((item) => item.districtPeriods.length > 0) && (
          <option value="district">District</option>
        )}
      </select>
    </label>
  );
  const reportYearFilter = (
    <label>
      Report Year
      <select
        name="period"
        value={period}
        onChange={(event) => {
          const next = event.target.value;
          setPeriod(next);
          if (!lockedArea && !category.districtsByPeriod[next]?.includes(area))
            setArea(reportType === "district" ? "districts" : "up");
        }}
      >
        {periods.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
  const districtFilter = lockedArea ? (
    <input type="hidden" name="area" value={lockedArea} />
  ) : reportType === "district" ? (
    <label>
      Select District
      <select
        name="area"
        value={area}
        onChange={(event) => setArea(event.target.value)}
      >
        <option value="districts">All districts</option>
        {[...districtIds]
          .sort((a, b) => names[a].localeCompare(names[b]))
          .map((id) => (
            <option key={id} value={id}>
              {names[id]}
            </option>
          ))}
      </select>
    </label>
  ) : (
    <input type="hidden" name="area" value="up" />
  );

  return (
    <form action={actionPath} method="get" className="panel filter-grid">
      {Object.entries(formParams).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      {topic === "school-profile" ? (
        <>
          {reportTypeFilter}
          {districtFilter}
          {categoryFilter}
          {indicatorsFilter}
          {reportYearFilter}
        </>
      ) : (
        <>
          {categoryFilter}
          {indicatorsFilter}
          {reportTypeFilter}
          {reportYearFilter}
          {districtFilter}
        </>
      )}
      <button className="control primary" type="submit">
        <SlidersHorizontal size={16} aria-hidden="true" /> Apply
      </button>
      <Link href={resetHref} className="control">
        <RotateCcw size={16} aria-hidden="true" /> Reset
      </Link>
    </form>
  );
}
