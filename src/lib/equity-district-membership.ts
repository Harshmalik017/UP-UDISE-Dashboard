import type { EquityPlanningIndicator } from "@/lib/equity-bottom-ten";

export type EquityDistrictBottomTenParameter = {
  parameter: string;
  indicators: {
    code: string;
    title: string;
    value: number | string | null;
    upValue: EquityPlanningIndicator["upValue"];
    unit: EquityPlanningIndicator["unit"];
    worseWhen: EquityPlanningIndicator["worseWhen"];
    sourceLabel: string;
    indiaBenchmark?: EquityPlanningIndicator["indiaBenchmark"];
  }[];
};

export function getDistrictBottomTenMembershipCounts(
  indicators: EquityPlanningIndicator[],
  districts: { district_id: string; canonical_label: string }[],
) {
  const countById = new Map<string, number>();
  for (const { district_id } of districts) {
    if (countById.has(district_id)) {
      throw new Error(`Duplicate equity district: ${district_id}.`);
    }
    countById.set(district_id, 0);
  }

  for (const indicator of indicators) {
    for (const { district_id } of indicator.districts) {
      const count = countById.get(district_id);
      if (count === undefined) {
        throw new Error(`Unknown equity membership district: ${district_id}.`);
      }
      countById.set(district_id, count + 1);
    }
  }

  return districts.map(({ district_id, canonical_label }) => {
    const value = countById.get(district_id);
    if (value === undefined) {
      throw new Error(`Unknown equity membership district: ${district_id}.`);
    }
    return { district_id, canonical_label, value };
  });
}

export function getDistrictBottomTenParameters(
  indicators: EquityPlanningIndicator[],
  districtId: string,
): EquityDistrictBottomTenParameter[] {
  if (
    !indicators.some(({ districtValues }) =>
      districtValues.some(({ district_id }) => district_id === districtId),
    )
  ) {
    throw new Error(`Unknown equity planning district: ${districtId}.`);
  }

  const grouped = new Map<string, EquityDistrictBottomTenParameter>();
  for (const indicator of indicators) {
    const district = indicator.districts.find(
      ({ district_id }) => district_id === districtId,
    );
    if (!district) continue;
    const group = grouped.get(indicator.parameter) ?? {
      parameter: indicator.parameter,
      indicators: [],
    };
    group.indicators.push({
      code: indicator.code,
      title: indicator.title,
      value: district.value,
      upValue: indicator.upValue,
      unit: indicator.unit,
      worseWhen: indicator.worseWhen,
      sourceLabel: indicator.sourceLabel,
      indiaBenchmark: indicator.indiaBenchmark,
    });
    grouped.set(indicator.parameter, group);
  }

  return Array.from(grouped.values());
}
