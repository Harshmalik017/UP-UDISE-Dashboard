"use client";

import type { ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { BarChart3, Table2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tabClass = cn(
  buttonVariants({ variant: "outline" }),
  "data-active:border-primary data-active:bg-primary data-active:text-primary-foreground",
);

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
          className="export-controls"
        >
          <Tabs.Tab value="table" className={tabClass}>
            <Table2 aria-hidden="true" /> Table
          </Tabs.Tab>
          <Tabs.Tab value="chart" className={tabClass}>
            <BarChart3 aria-hidden="true" /> Chart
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
