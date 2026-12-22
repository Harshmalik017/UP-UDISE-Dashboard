import type { MapObservation } from "./dashboard-types";

export function rankEquityDistricts(
  districts: { district_id: string; canonical_label: string }[],
  observations: MapObservation[],
  order: "low" | "high" | "name",
) {
  const byId = new Map(observations.map((row) => [row.geography.id, row]));
  return districts
    .map((district) => {
      const observation = byId.get(district.district_id);
      const value =
        observation?.value_status === "observed" &&
        typeof observation.value === "number" &&
        Number.isFinite(observation.value)
          ? observation.value
          : null;
      return { ...district, observation, value };
    })
    .sort((a, b) => {
      const byName = a.canonical_label.localeCompare(b.canonical_label, "en");
      if (order === "name" || a.value === b.value) return byName;
      if (a.value === null) return 1;
      if (b.value === null) return -1;
      return order === "high" ? b.value - a.value : a.value - b.value;
    });
}

type EquityComparison =
  | { status: "reported"; difference: number; unit: string }
  | { status: "unavailable"; reason: string };

export function compareEquityValues(
  district: MapObservation | undefined,
  reference: MapObservation | undefined,
): EquityComparison {
  if (district?.value_status === "categorical_grade") {
    return {
      status: "unavailable",
      reason:
        "PGI grades are categories, not scores or ranks. There is no single statewide district grade.",
    };
  }
  if (
    !district ||
    district.value_status !== "observed" ||
    typeof district.value !== "number" ||
    !Number.isFinite(district.value)
  ) {
    return {
      status: "unavailable",
      reason:
        "The district value is not available. The UP reference never replaces a district value.",
    };
  }
  if (
    !reference ||
    reference.value_status !== "observed" ||
    typeof reference.value !== "number" ||
    !Number.isFinite(reference.value)
  ) {
    return {
      status: "unavailable",
      reason: "No numeric UP reference is available for this measure.",
    };
  }
  if (
    district.geography.type !== "district" ||
    reference.geography.type !== "state" ||
    reference.geography.id !== "up" ||
    district.source_period !== reference.source_period ||
    district.unit !== reference.unit
  ) {
    return {
      status: "unavailable",
      reason:
        "A gap is not shown because geography, source period or unit does not match.",
    };
  }
  return {
    status: "reported",
    difference: district.value - reference.value,
    unit: district.unit,
  };
}
