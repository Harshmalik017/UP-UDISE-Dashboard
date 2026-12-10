"use client";

import type { ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { BarChart3, Table2 } from "lucide-react";

export function SeriesViews({
  chart,
  table,
  actions,
  defaultView = "chart",
}: {
  chart: ReactNode;
  table?: ReactNode;
  actions?: ReactNode;
  defaultView?: "table" | "chart";
}) {
  if (!table)
    return (
      <div className="stack">
        {actions && <div className="series-toolbar">{actions}</div>}
        {chart}
      </div>
    );
  return (
    <Tabs.Root defaultValue={defaultView} className="stack">
      <div className="series-toolbar">
        <Tabs.List
          aria-label="Observation presentation"
          className="export-controls series-tabs"
        >
          <Tabs.Tab value="table" className="control">
            <Table2 size={16} aria-hidden="true" /> Table
          </Tabs.Tab>
          <Tabs.Tab value="chart" className="control">
            <BarChart3 size={16} aria-hidden="true" /> Chart
          </Tabs.Tab>
        </Tabs.List>
        {actions}
      </div>
      <Tabs.Panel value="table" className="series-panel">
        {table}
      </Tabs.Panel>
      <Tabs.Panel value="chart" className="series-panel">
        {chart}
      </Tabs.Panel>
    </Tabs.Root>
  );
}
