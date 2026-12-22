"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowDown, ArrowUp } from "lucide-react";
import { AppDialogPopup } from "@/components/app-dialog";
import { DialogCloseButton } from "@/components/dialog-close-button";
import { Button } from "@/components/ui/button";
import { EquityBenchmarkPills } from "@/components/equity-benchmark-pills";
import {
  equityParameterMatches,
  equityParameters,
  equityThemeIcons,
} from "@/components/equity-theme-icons";
import type { EquityPlanningIndicator } from "@/lib/equity-bottom-ten";

export function EquityIndicatorsDialog({
  indicators,
  prefix,
}: {
  indicators: EquityPlanningIndicator[];
  prefix: string;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={
          <Button size="sm" className="equity-focus-indicators-trigger" />
        }
      >
        View all {indicators.length} indicators
      </Dialog.Trigger>
      <AppDialogPopup className="stack equity-focus-indicators-dialog">
        <div className="equity-focus-indicators-header">
          <div>
            <Dialog.Title className="text-panel-heading">
              All {indicators.length} indicators
            </Dialog.Title>
            <Dialog.Description>
              Units inferred from source headings
            </Dialog.Description>
          </div>
          <DialogCloseButton />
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
                    Source{sources.length > 1 ? "s" : ""}: {sources.join(" · ")}
                  </span>
                </div>
                <span className="equity-focus-indicator-count">
                  {entries.length}{" "}
                  {entries.length === 1 ? "indicator" : "indicators"}
                </span>
              </div>
              <ul className="equity-focus-indicators-list">
                {entries.map((entry) => {
                  const DirectionIcon =
                    entry.worseWhen === "Higher" ? ArrowUp : ArrowDown;
                  return (
                    <li key={entry.code} data-indicator-code={entry.code}>
                      <div className="equity-focus-indicator-heading">
                        <strong>{entry.title}</strong>
                        {sources.length > 1 && (
                          <span className="equity-focus-sources">
                            Source: {entry.sourceLabel}
                          </span>
                        )}
                      </div>
                      <EquityBenchmarkPills indicator={entry} compact />
                      <div className="equity-focus-indicator-pills">
                        <span className="equity-focus-worse-pill">
                          <DirectionIcon size={12} aria-hidden="true" />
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
      </AppDialogPopup>
    </Dialog.Root>
  );
}
