export const districtReportKeys = [
  "view",
  "topic",
  "table",
  "indicator",
  "area",
  "dimensions",
  "report",
  "period",
] as const;

export function districtDialogHref(
  pathname: string,
  search: string,
  districtId?: string,
) {
  const params = new URLSearchParams(search);
  for (const key of districtReportKeys) params.delete(key);
  if (districtId === undefined) params.delete("district");
  else params.set("district", districtId);
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}`;
}
