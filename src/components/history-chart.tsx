"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatValue, unitLabel } from "@/lib/catalogue";
import { TrendingUp } from "lucide-react";
import { CopyChartButton } from "./copy-chart-button";

export function HistoryChart({
  rows,
}: {
  rows: { period: string; value: number | null; unit: string }[];
}) {
  return (
    <section className="panel" data-chart-card aria-label="Change over time">
      <div className="card-heading">
        <h2>
          <TrendingUp size={20} aria-hidden="true" /> Change over time
        </h2>
        <span className="period-pill">Multiple periods</span>
        <CopyChartButton />
      </div>
      <div style={{ height: 300, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={rows}
            margin={{ top: 20, right: 24, bottom: 10, left: 8 }}
            accessibilityLayer
          >
            <XAxis dataKey="period" hide />
            <YAxis hide />
            <Tooltip
              formatter={(value) =>
                typeof value === "number" ? formatValue(value) : String(value)
              }
            />
            <Line
              type="linear"
              dataKey="value"
              name={unitLabel(rows[0].unit)}
              stroke="var(--palette-action-primary)"
              strokeWidth={2}
              dot={{ r: 4 }}
              connectNulls={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <details>
        <summary>View history table</summary>
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="History data"
        >
          <table>
            <caption>Same source, definition, location and categories.</caption>
            <thead>
              <tr>
                <th scope="col">Period</th>
                <th scope="col">Value</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.period}>
                  <th scope="row">{row.period}</th>
                  <td>{formatValue(row.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
