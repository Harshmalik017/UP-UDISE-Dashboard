import publication from "@/data/generated/equity-bottom-ten.json";
import { districts } from "@/lib/dashboard-data";

export type EquityBottomTenIndicator = {
  code: string;
  parameter: string;
  title: string;
  worseWhen: "Lower" | "Higher";
  sourceSheet: string;
  sourceRow: number;
  sourceLabel: string;
  upValue: number | string | null;
  unit: "percent" | "percentage points" | "ratio/index";
  districts: {
    district_id: string;
    canonical_label: string;
    value: number | string | null;
  }[];
};

export type EquityPlanningIndicator = EquityBottomTenIndicator & {
  districtValues: { district_id: string; value: number | string | null }[];
};

function districtValues(index: number, code: string) {
  const values: Record<
    string,
    { value: number | string | null; value_cell: string }
  > = publication.indicators[index].district_values;
  if (
    Object.keys(values).length !== districts.length ||
    districts.some(
      ({ district_id }) =>
        !values[district_id] ||
        !/^[A-Z]+[1-9]\d*$/.test(values[district_id].value_cell),
    )
  ) {
    throw new Error(`Invalid district equity values: ${code}.`);
  }
  return values;
}

export function loadEquityBottomTen(): EquityBottomTenIndicator[] {
  if (
    publication.source.sha256 !==
      "8BA5F1CC4B0EAEA55FE2B833008AB264CD0FC0FC8EACFA1C1001CA5FCA093A26" ||
    publication.source.sheet !== "Bottom10_Lists" ||
    publication.indicators.length !== 120 ||
    new Set(publication.indicators.map(({ code }) => code)).size !== 120 ||
    publication.parameters.length !== 13 ||
    new Set(publication.indicators.map(({ parameter }) => parameter)).size !==
      13
  ) {
    throw new Error("Invalid equity Bottom10_Lists publication.");
  }

  const districtById = new Map(
    districts.map((district) => [district.district_id, district]),
  );
  return publication.indicators.map((indicator) => {
    if (
      !publication.parameters.includes(indicator.parameter) ||
      indicator.source_sheet === "R08_ST" ||
      !["Lower", "Higher"].includes(indicator.worse_when) ||
      indicator.districts.length !== 10 ||
      new Set(indicator.districts.map(({ district_id }) => district_id))
        .size !== 10
    ) {
      throw new Error(`Invalid bottom-ten indicator: ${indicator.code}.`);
    }
    const worseWhen = indicator.worse_when;
    if (worseWhen !== "Lower" && worseWhen !== "Higher") {
      throw new Error(`Invalid Worse when direction: ${indicator.code}.`);
    }
    const unit = indicator.unit;
    if (
      (unit !== "percent" &&
        unit !== "percentage points" &&
        unit !== "ratio/index") ||
      indicator.unit_status !== "inferred_from_source_heading" ||
      !indicator.source_label
    ) {
      throw new Error(`Invalid value metadata: ${indicator.code}.`);
    }
    return {
      code: indicator.code,
      parameter: indicator.parameter,
      title: indicator.title,
      worseWhen,
      sourceSheet: indicator.source_sheet,
      sourceRow: indicator.source_row,
      sourceLabel: indicator.source_label,
      upValue: indicator.up_value,
      unit,
      districts: indicator.districts.map(({ district_id, value }) => {
        const district = districtById.get(district_id);
        if (!district) {
          throw new Error(`Unknown bottom-ten district: ${district_id}.`);
        }
        return {
          district_id,
          canonical_label: district.canonical_label,
          value,
        };
      }),
    };
  });
}

export function loadEquityPlanningIndicators(): EquityPlanningIndicator[] {
  return loadEquityBottomTen().map((indicator, index) => {
    const values = districtValues(index, indicator.code);
    if (
      indicator.districts.some(
        ({ district_id, value }) => values[district_id].value !== value,
      )
    ) {
      throw new Error(`Inconsistent bottom-ten values: ${indicator.code}.`);
    }
    return {
      ...indicator,
      districtValues: districts.map(({ district_id }) => ({
        district_id,
        value: values[district_id].value,
      })),
    };
  });
}

export function loadDistrictEquityIndicators(districtId: string) {
  if (!districts.some(({ district_id }) => district_id === districtId)) {
    throw new Error(`Unknown equity factsheet district: ${districtId}.`);
  }
  return loadEquityBottomTen().map((indicator, index) => {
    const values = districtValues(index, indicator.code);
    const entry = values[districtId];
    const { districts: bottomTen, ...metadata } = indicator;
    return {
      ...metadata,
      ...entry,
      bottomTen: bottomTen.some(
        ({ district_id }) => district_id === districtId,
      ),
    };
  });
}
