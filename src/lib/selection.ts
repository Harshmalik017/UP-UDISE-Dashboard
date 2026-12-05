import type { Query } from "./dashboard-types";

export function scalar(
  query: Query,
  key: string,
  messages: string[],
): string | undefined {
  const value = query[key];
  if (Array.isArray(value)) {
    messages.push(
      `Repeated ${key} parameters are invalid; the documented default is shown.`,
    );
    return undefined;
  }
  return value;
}

export function validOption(
  value: string | undefined,
  options: string[],
  fallback: string,
  label: string,
  messages: string[],
): string {
  if (value === undefined) return fallback;
  if (options.includes(value)) return value;
  messages.push(`Unsupported ${label}: "${value}". Reset to ${fallback}.`);
  return fallback;
}

export function comparisonSelection(query: Query, ids: string[]) {
  const messages: string[] = [];
  const raw = query.district;
  const selected = raw === undefined ? [] : Array.isArray(raw) ? raw : [raw];
  const invalid = selected.filter((id) => !ids.includes(id));
  if (invalid.length)
    messages.push(`Unknown districts: ${invalid.join(", ")}.`);
  if (new Set(selected).size !== selected.length)
    messages.push("Duplicate districts are not allowed.");
  if (selected.length > 4)
    messages.push(
      "Select at most four districts; no comparison is produced for an excess selection.",
    );
  if (query.up !== undefined && query.up !== "yes")
    messages.push('The UP reference parameter must be "yes".');
  if (query.up === "yes" && selected.length === 0)
    messages.push("Select at least one district before adding a UP reference.");
  for (const key of Object.keys(query)) {
    if (
      ![
        "view",
        "district",
        "up",
        "table",
        "indicator",
        "dimensions",
        "period",
      ].includes(key)
    )
      messages.push(`Unknown parameter: ${key}.`);
  }
  return {
    selected,
    includeUp: query.up === "yes",
    messages,
    valid: messages.length === 0,
  };
}
