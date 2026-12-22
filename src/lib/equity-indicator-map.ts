export const districtMapColours = [
  "#ede9f9",
  "#d3c9ef",
  "#af95e0",
  "#7c57c9",
  "#4a2f9e",
];

export const districtMapOrangeColours = [
  "#fff1d6",
  "#fed7aa",
  "#fb923c",
  "#9a3412",
  "#7c2d12",
];

export const equityIndicatorColours = [
  "#fff7ed",
  "#fed7aa",
  "#fdba74",
  "#ef4444",
  "#b91c1c",
];

export function equityIndicatorMap(
  districts: {
    district_id: string;
    canonical_label: string;
    value: number | string | null;
  }[],
  worseWhen: "Lower" | "Higher",
) {
  const reported = districts
    .filter(
      (district): district is typeof district & { value: number } =>
        typeof district.value === "number" && Number.isFinite(district.value),
    )
    .sort(
      (a, b) =>
        (worseWhen === "Lower" ? a.value - b.value : b.value - a.value) ||
        a.canonical_label.localeCompare(b.canonical_label, "en"),
    );
  const values = reported.map(({ value }) => value);
  const minimum = values.length ? Math.min(...values) : null;
  const maximum = values.length ? Math.max(...values) : null;

  function colour(value: number | string | null) {
    if (
      typeof value !== "number" ||
      !Number.isFinite(value) ||
      minimum === null ||
      maximum === null
    )
      return null;
    if (minimum === maximum) return equityIndicatorColours[1];
    const index = Math.min(
      equityIndicatorColours.length - 1,
      Math.floor(
        ((value - minimum) / (maximum - minimum)) *
          equityIndicatorColours.length,
      ),
    );
    return equityIndicatorColours[
      worseWhen === "Lower" ? equityIndicatorColours.length - 1 - index : index
    ];
  }

  return {
    minimum,
    maximum,
    worseWhen,
    colour,
    colours:
      worseWhen === "Lower"
        ? [...equityIndicatorColours].reverse()
        : equityIndicatorColours,
    bottomFifteen: reported.slice(0, 15),
    missing: districts.length - reported.length,
  };
}
