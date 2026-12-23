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

export const equityIndicatorColours = ["#fff7ed", "#fdba74", "#dc2626"];

/** True when white text reads better than dark text on a `#rrggbb` shade.
 * Pattern fills and missing colours count as light. */
export function isDarkShade(colour: string | null | undefined) {
  if (!colour || !/^#[0-9a-f]{6}$/i.test(colour)) return false;
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(colour.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  // Highest relative luminance that still gives white text 4.5:1.
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue <= 0.1833;
}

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
    rankedDistricts: reported,
    bottomFifteen: reported.slice(0, 15),
    missing: districts.length - reported.length,
  };
}

export function equityFrequencyMap(
  districts: Parameters<typeof equityIndicatorMap>[0],
) {
  const scale = equityIndicatorMap(districts, "Higher");
  const bands = [
    { label: "0–12", colour: equityIndicatorColours[0] },
    { label: "13–25", colour: equityIndicatorColours[1] },
    { label: "26+", colour: equityIndicatorColours[2] },
  ];

  return {
    ...scale,
    bands,
    colour(value: number | string | null) {
      if (
        typeof value !== "number" ||
        !Number.isSafeInteger(value) ||
        value < 0
      )
        return null;
      return bands[value <= 12 ? 0 : value <= 25 ? 1 : 2].colour;
    },
  };
}
