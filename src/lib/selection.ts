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
