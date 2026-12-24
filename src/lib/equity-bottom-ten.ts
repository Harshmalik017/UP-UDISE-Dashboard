import publication from "@/data/generated/equity-bottom-ten.json";
import indiaPublication from "@/data/generated/equity-india-benchmarks.json";
import { districts } from "@/lib/dashboard-data";
import { memoizeByKey, once } from "@/lib/memo";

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

export type EquityIndiaBenchmark = {
  value: number;
  period: "Assessment 2024" | "2025-26";
  sourceWorkbook: "WB-IN";
  sourceCells: string[];
  calculation: "reported" | "difference";
  unitNote: string;
  sourceSha256: string;
};

export type EquityPlanningIndicator = EquityBottomTenIndicator & {
  districtValues: Record<string, number | string | null>;
  indiaBenchmark?: EquityIndiaBenchmark;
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

function getIndiaBenchmark(
  indicator: EquityBottomTenIndicator,
): EquityIndiaBenchmark | undefined {
  const benchmark = indiaPublication.benchmarks.find(
    ({ code }) => code === indicator.code,
  );
  if (!benchmark) return undefined;
  if (
    benchmark.title !== indicator.title ||
    benchmark.source_label !== indicator.sourceLabel ||
    benchmark.unit !== indicator.unit ||
    benchmark.up_value !== indicator.upValue ||
    benchmark.unit_status !== "inferred_from_source_heading" ||
    !Number.isFinite(benchmark.value) ||
    (benchmark.period !== "Assessment 2024" &&
      benchmark.period !== "2025-26") ||
    (benchmark.calculation !== "reported" &&
      benchmark.calculation !== "difference") ||
    benchmark.sources.length !==
      (benchmark.calculation === "reported" ? 1 : 2) ||
    benchmark.sources.some(({ cell }) => !/^Tab-\d+![A-Z]+[1-9]\d*$/.test(cell))
  ) {
    throw new Error(`India benchmark binding changed for ${indicator.code}.`);
  }
  return {
    value: benchmark.value,
    period: benchmark.period,
    sourceWorkbook: "WB-IN",
    sourceCells: benchmark.sources.map(({ cell }) => cell),
    calculation: benchmark.calculation,
    unitNote: benchmark.sources.some(
      ({ registry_unit }) => registry_unit === "count",
    )
      ? "Percent inferred from the equity heading; the source registry still classifies these distribution cells as counts."
      : "Units inferred from source headings.",
    sourceSha256: indiaPublication.sources[0].sha256,
  };
}

function buildEquityBottomTen(): EquityBottomTenIndicator[] {
  if (
    publication.source.sha256 !==
      "FB3D1ABCBC0AD96B2AF892840B1A97BAE204C4C89A6BBC2CA0B15932E31F8A08" ||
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

const validateIndiaPublication = once(() => {
  if (
    indiaPublication.sources[0].workbook !== "WB-IN" ||
    indiaPublication.sources[0].sha256 !==
      "7E96D51E8853F76210CCD854164F5A4C14E87025BE8E0EF24FD7B4CAD095780F" ||
    indiaPublication.sources[1].workbook !== "WB-UP" ||
    indiaPublication.sources[1].sha256 !==
      "BE88959F7131B8AA76E9F21E7D25A1862DBF36252138289283743AA767206722" ||
    new Set(indiaPublication.benchmarks.map(({ code }) => code)).size !==
      indiaPublication.benchmarks.length ||
    indiaPublication.benchmarks.some(
      ({ code }) =>
        !publication.indicators.some((indicator) => indicator.code === code),
    )
  ) {
    throw new Error("Invalid India benchmark publication.");
  }
});

function buildEquityPlanningIndicators(): EquityPlanningIndicator[] {
  validateIndiaPublication();
  return loadEquityBottomTen().map((indicator, index) => {
    const values = districtValues(index, indicator.code);
    if (
      indicator.districts.some(
        ({ district_id, value }) => values[district_id].value !== value,
      )
    ) {
      throw new Error(`Inconsistent bottom-ten values: ${indicator.code}.`);
    }
    const indiaBenchmark = getIndiaBenchmark(indicator);
    return {
      ...indicator,
      districtValues: Object.fromEntries(
        districts.map(({ district_id }) => [
          district_id,
          values[district_id].value,
        ]),
      ),
      ...(indiaBenchmark ? { indiaBenchmark } : {}),
    };
  });
}

function buildDistrictEquityIndicators(districtId: string) {
  if (!districts.some(({ district_id }) => district_id === districtId)) {
    throw new Error(`Unknown equity factsheet district: ${districtId}.`);
  }
  validateIndiaPublication();
  return loadEquityBottomTen().map((indicator, index) => {
    const values = districtValues(index, indicator.code);
    const entry = values[districtId];
    const { districts: bottomTen, ...metadata } = indicator;
    const indiaBenchmark = getIndiaBenchmark(indicator);
    return {
      ...metadata,
      ...entry,
      ...(indiaBenchmark ? { indiaBenchmark } : {}),
      bottomTen: bottomTen.some(
        ({ district_id }) => district_id === districtId,
      ),
    };
  });
}

export const loadEquityBottomTen = once(buildEquityBottomTen);
export const loadEquityPlanningIndicators = once(buildEquityPlanningIndicators);
export const loadDistrictEquityIndicators = memoizeByKey(
  buildDistrictEquityIndicators,
  75,
);

export const loadEquitySourceLabels = once((): string[] => [
  ...new Set(loadEquityBottomTen().map(({ sourceLabel }) => sourceLabel)),
]);
