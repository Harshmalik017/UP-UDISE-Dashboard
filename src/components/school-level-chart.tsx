"use client";

import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatValue } from "@/lib/catalogue";

type SchoolLevelDatum = {
  level: string;
  count: number;
};

export function SchoolLevelChart({
  data,
  label,
  colour,
}: {
  data: SchoolLevelDatum[];
  label: string;
  colour: string;
}) {
  return (
    <section aria-label={`${label} counts by level`} className="space-y-3">
      <div className="school-level-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            accessibilityLayer
            margin={{ top: 30, right: 12, bottom: 20, left: 0 }}
          >
            <XAxis
              dataKey="level"
              tick={{
                fill: "var(--palette-text-secondary)",
                fontSize: 10,
                fontWeight: 700,
              }}
              interval={0}
              angle={-15}
              textAnchor="end"
              height={55}
              tickLine={false}
              axisLine={false}
            />
            <YAxis hide />
            <Tooltip
              formatter={(value) =>
                typeof value === "number" ? formatValue(value) : String(value)
              }
            />
            <Bar
              dataKey="count"
              name="Schools"
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
              fill={colour}
            >
              <LabelList
                dataKey="count"
                position="top"
                formatter={(value) =>
                  typeof value === "number" ? formatValue(value) : String(value)
                }
                fill="var(--palette-text-primary)"
                fontSize={11}
                fontWeight={700}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
