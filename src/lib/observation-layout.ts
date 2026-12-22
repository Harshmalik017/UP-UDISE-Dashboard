import { plainLabel } from "./catalogue";
import type { Binding, Observation } from "./dashboard-types";

export function breakdownPath(binding: Binding): string[] {
  return plainLabel(binding.header_path).split(" / ");
}

export function observationColumns(rows: Observation[], bindings: Binding[]) {
  const keys = new Set(rows.map((row) => row.provenance.binding_key));
  const columnNumber = (key: string) =>
    [...key.split("!").at(-1)!].reduce(
      (number, letter) => number * 26 + letter.charCodeAt(0) - 64,
      0,
    );
  return bindings
    .filter((binding) => keys.has(binding.binding_key))
    .sort(
      (a, b) =>
        a.workbook_code.localeCompare(b.workbook_code) ||
        a.sheet.localeCompare(b.sheet) ||
        columnNumber(a.binding_key) - columnNumber(b.binding_key),
    )
    .map((binding) => ({ binding, path: breakdownPath(binding) }));
}

export function indicatorTableSections(
  rows: Observation[],
  bindings: Binding[],
) {
  const management = (value: string) => {
    if (/^all (?:management|schools)$/i.test(value.trim()))
      return "All Schools";
    if (/^state government(?: schools)?$/i.test(value.trim()))
      return "State Government Schools";
    return undefined;
  };
  const bindingByKey = new Map(
    bindings.map((binding) => [binding.binding_key, binding]),
  );
  const sections = new Map<string, Observation[]>();
  for (const row of rows) {
    const binding = bindingByKey.get(row.provenance.binding_key);
    if (!binding)
      throw new Error(`Missing binding: ${row.provenance.binding_key}`);
    const headerManagement = binding.header_path
      .split(">")
      .map(management)
      .find(Boolean);
    const managementDimension = Object.entries(row.dimensions).find(([key]) =>
      /^(?:management|magagement)(?:\s*\[[A-Z]+\])?$/i.test(key),
    );
    const title =
      headerManagement ??
      (managementDimension ? management(managementDimension[1]) : undefined) ??
      "Other published breakdowns";
    const section = sections.get(title) ?? [];
    section.push({
      ...row,
      dimensions: Object.fromEntries(
        Object.entries(row.dimensions).filter(
          ([key]) =>
            title === "Other published breakdowns" ||
            key !== managementDimension?.[0],
        ),
      ),
    });
    sections.set(title, section);
  }
  return [
    "All Schools",
    "State Government Schools",
    "Other published breakdowns",
  ]
    .filter((title) => sections.has(title))
    .map((title) => ({
      title:
        sections.size === 1 && title === "Other published breakdowns"
          ? "Source observations"
          : title,
      rows: sections.get(title)!,
      bindings: bindings.map((binding) => ({
        ...binding,
        header_path:
          binding.header_path
            .split(">")
            .filter((part) => !management(part))
            .join(" > ") || "Value",
      })),
    }));
}

export function compactObservationColumns(
  rows: Observation[],
  bindings: Binding[],
) {
  const columns = observationColumns(rows, bindings);
  const identity = (binding: Binding) => {
    let header = binding.header_path.toLowerCase();
    if (binding.sheet === "Tab-3") {
      header = header.replace(
        /percentage of:\s*>\s*(.+)$/,
        "infrastructure facilities: > $1 > available",
      );
    }
    if (binding.sheet === "Tab-9") {
      header = header
        .replace(
          /percentage of female teachers$/,
          "number of teachers > female",
        )
        .replace(
          /percentage of schools with single teachers$/,
          "no. of schools with single teachers",
        );
    }
    if (binding.sheet === "Tab-46" || binding.sheet === "Tab-47") {
      header = header.replace(
        /percent distribution of teachers/,
        "number of teachers",
      );
    }
    return JSON.stringify([
      binding.workbook_code,
      binding.sheet,
      binding.reference_period,
      header
        .replace(/\(\s*%\s*\)/g, "")
        .replace(/\bpercent distribution\b/g, "distribution")
        .replace(/percentage\s+of\s*:?\s*>?/g, "")
        .split(">")
        .map((part) => part.trim())
        .filter((part) => part && !/^(?:number|percent)$/.test(part))
        .join(" > "),
    ]);
  };
  const paired = new Set<string>();
  const compact = columns.map((column) => {
    if (column.binding.unit !== "count") return column;
    const percentages = columns.filter(
      ({ binding }) =>
        binding.unit === "percent" &&
        identity(binding) === identity(column.binding),
    );
    if (percentages.length !== 1) return column;
    const percentageBinding = percentages[0].binding;
    // Ambiguous source paths must remain separate, never consume a value twice.
    if (
      columns.filter(
        ({ binding }) =>
          binding.unit === "count" &&
          identity(binding) === identity(column.binding),
      ).length !== 1
    )
      return column;
    paired.add(percentageBinding.binding_key);
    return {
      ...column,
      path:
        column.path.length > 1 && column.path.at(-1) === "Number"
          ? column.path.slice(0, -1)
          : column.path,
      percentageBinding,
    };
  });
  return compact.filter(({ binding }) => !paired.has(binding.binding_key));
}

export function groupChartObservations(
  rows: Observation[],
  bindings: Binding[],
) {
  const bindingByKey = new Map(
    bindings.map((binding) => [binding.binding_key, binding]),
  );
  const groups = new Map<string, Observation[]>();
  for (const row of rows) {
    const binding = bindingByKey.get(row.provenance.binding_key);
    if (!binding)
      throw new Error(`Missing binding: ${row.provenance.binding_key}`);
    const key = JSON.stringify([
      row.provenance.workbook_code,
      row.provenance.sheet,
      breakdownPath(binding).slice(0, -1),
      row.unit,
      binding.value_type,
      row.source_period,
      Object.entries(row.dimensions).sort(([a], [b]) => a.localeCompare(b)),
    ]);
    const group = groups.get(key);
    if (group) group.push(row);
    else groups.set(key, [row]);
  }
  return [...groups.values()];
}
