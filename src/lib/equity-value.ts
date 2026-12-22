import { formatValue } from "@/lib/catalogue";
import type { EquityBottomTenIndicator } from "@/lib/equity-bottom-ten";

export function equitySourceValue(
  value: number | string | null,
  unit: EquityBottomTenIndicator["unit"],
) {
  if (typeof value !== "number")
    return `Not available (${value === null || value === "" ? "blank" : value})`;
  return `${formatValue(value)}${unit === "percent" ? "%" : unit === "percentage points" ? " pp" : ""}`;
}
