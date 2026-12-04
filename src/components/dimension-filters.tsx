"use client";

import { useState } from "react";
import { dimensionName, plainLabel } from "@/lib/catalogue";

export function DimensionFilters({
  tuples,
  initial,
}: {
  tuples: string[];
  initial: string;
}) {
  const [selected, setSelected] = useState(initial);
  const combinations = tuples.map((tuple) => ({
    tuple,
    dimensions: JSON.parse(tuple) as Record<string, string>,
  }));
  const dimensions = JSON.parse(selected) as Record<string, string>;
  const keys = [
    ...new Set(combinations.flatMap((item) => Object.keys(item.dimensions))),
  ];
  return (
    <>
      <input type="hidden" name="dimensions" value={selected} />
      {keys.map((key, index) => {
        const preceding = keys.slice(0, index);
        const compatible = combinations.filter((item) =>
          preceding.every((name) => item.dimensions[name] === dimensions[name]),
        );
        const options = [
          ...new Set(compatible.map((item) => item.dimensions[key] ?? "")),
        ];
        return (
          <label key={key}>
            {dimensionName(key)}
            <select
              value={dimensions[key] ?? ""}
              onChange={(event) => {
                const next = compatible.find(
                  (item) => (item.dimensions[key] ?? "") === event.target.value,
                );
                if (next) setSelected(next.tuple);
              }}
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {option ? plainLabel(option) : "Not specified"}
                </option>
              ))}
            </select>
          </label>
        );
      })}
      {keys.length > 1 && (
        <p className="source-note" role="status">
          Choices update to show available combinations.
        </p>
      )}
    </>
  );
}
