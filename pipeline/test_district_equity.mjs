import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const read = (file) =>
  fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const registry = JSON.parse(read("src/data/generated/district-registry.json"));
const publication = JSON.parse(
  read("src/data/generated/equity-bottom-ten.json"),
);
const indiaPublication = JSON.parse(
  read("src/data/generated/equity-india-benchmarks.json"),
);
const districtPartition = JSON.parse(
  read("src/data/generated/partitions/school-profile/district/2025-26.json"),
);
const moduleUrl = (source, fileName = "test.ts") => {
  const { outputText } = ts.transpileModule(source, {
    fileName,
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.React },
  });
  return `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
};
const districtData = `const districts = ${JSON.stringify(registry.districts)};`;
const memoUrl = moduleUrl(read("src/lib/memo.ts"));
const {
  loadDistrictEquityIndicators,
  loadEquityBottomTen,
  loadEquityPlanningIndicators,
} = await import(
  moduleUrl(
    read("src/lib/equity-bottom-ten.ts")
      .replace(
        'import indiaPublication from "@/data/generated/equity-india-benchmarks.json";',
        `const indiaPublication = ${JSON.stringify(indiaPublication)};`,
      )
      .replace(
        'import publication from "@/data/generated/equity-bottom-ten.json";',
        `const publication = ${JSON.stringify(publication)};`,
      )
      .replace(
        'import { districts } from "@/lib/dashboard-data";',
        districtData,
      )
      .replace('"@/lib/memo"', JSON.stringify(memoUrl)),
  )
);
const { getDistrictBottomTenMembershipCounts, getDistrictBottomTenParameters } =
  await import(moduleUrl(read("src/lib/equity-district-membership.ts")));
const equityMapUrl = moduleUrl(read("src/lib/equity-indicator-map.ts"));
const {
  equityFrequencyMap,
  equityIndicatorMap,
  equityIndicatorColours,
  districtMapColours,
  districtMapOrangeColours,
  isDarkShade,
} = await import(equityMapUrl);
const reactUrl = pathToFileURL(createRequire(import.meta.url).resolve("react"));
const { MapLegend } = await import(
  moduleUrl(
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
      read("src/components/equity-map-legend.tsx").replace(
        /import \{[\s\S]*?\} from "@\/lib\/equity-indicator-map";/,
        `const equityIndicatorColours = ${JSON.stringify(equityIndicatorColours)};`,
      ),
    "test.tsx",
  )
);
const { equityParameters, equityParameterMatches } = await import(
  moduleUrl(
    read("src/components/equity-theme-icons.tsx").replace(
      /import \{[\s\S]*?\} from "lucide-react";/,
      "const Accessibility = 0, Baby = 0, BookOpen = 0, Building2 = 0, GraduationCap = 0, HandCoins = 0, Monitor = 0, School = 0, Users = 0, UserRound = 0;",
    ),
    "test.tsx",
  )
);
const { districtProfile } = await import(
  moduleUrl(
    read("src/lib/district-profile.ts")
      .replace(
        'import { districts } from "@/lib/dashboard-data";',
        districtData,
      )
      .replace(
        'import { tab1 } from "@/lib/tab1";',
        `const tab1 = { districts: ${JSON.stringify(districtPartition.observations)} };`,
      ),
  )
);
const catalogueUrl = moduleUrl(read("src/lib/catalogue.ts"));
const equityValueUrl = moduleUrl(
  read("src/lib/equity-value.ts").replace(
    '"@/lib/catalogue"',
    JSON.stringify(catalogueUrl),
  ),
);
const { equitySourceValue } = await import(equityValueUrl);
const { DistrictRankingTable } = await import(
  moduleUrl(
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
      read("src/components/district-ranking-table.tsx")
        .replace('from "react"', `from ${JSON.stringify(reactUrl.href)}`)
        .replace(
          'import { TriangleAlert } from "lucide-react";',
          "const TriangleAlert = () => null;",
        )
        .replace(
          'import { EquityBenchmarkPills } from "@/components/equity-benchmark-pills";',
          "const EquityBenchmarkPills = () => null;",
        )
        .replace('"@/lib/equity-indicator-map"', JSON.stringify(equityMapUrl))
        .replace('"@/lib/equity-value"', JSON.stringify(equityValueUrl)),
    "test.tsx",
  )
);
const { EquityBenchmarkPills } = await import(
  moduleUrl(
    `import React from ${JSON.stringify(reactUrl.href)};\n` +
      read("src/components/equity-benchmark-pills.tsx").replace(
        '"@/lib/equity-value"',
        JSON.stringify(equityValueUrl),
      ),
    "test.tsx",
  )
);

test("publishes the revised Access ratios, shares without internet and Jhansi gap count", () => {
  const indicators = loadEquityPlanningIndicators();
  for (const [code, cell, upValue] of [
    ["A1", "C8", "13.22"],
    ["A2", "D8", "6.51"],
    ["A3", "E8", "1.33"],
    ["X1", "C8", "57.41"],
    ["X5", "G8", "41.75"],
  ]) {
    const source = publication.indicators.find((row) => row.code === code);
    const indicator = indicators.find((row) => row.code === code);
    assert.equal(source.up_value_cell, cell, code);
    assert.equal(indicator.upValue.toFixed(2), upValue, code);
    if (code.startsWith("X")) {
      assert.equal(indicator.sourceSheet, "R12_Digital");
      assert.equal(indicator.districtValues["dist-jhansi"], 0, code);
      assert.ok(
        !indicator.districts.some((row) => row.district_id === "dist-jhansi"),
      );
    }
  }
  assert.ok(!indicators.some(({ code }) => code === "A8"));
  const counts = getDistrictBottomTenMembershipCounts(
    indicators,
    registry.districts,
  );
  assert.equal(
    counts.find(({ district_id }) => district_id === "dist-jhansi").value,
    9,
  );
});

test("all 75 factsheets join all 120 source-coded values, units and provenance", () => {
  for (const district of registry.districts) {
    const indicators = loadDistrictEquityIndicators(district.district_id);
    assert.equal(indicators.length, 120);
    assert.equal(
      new Set(indicators.map(({ parameter }) => parameter)).size,
      13,
    );
    for (const [index, indicator] of indicators.entries()) {
      const source = publication.indicators[index];
      assert.equal(indicator.code, source.code);
      assert.equal(
        indicator.value,
        source.district_values[district.district_id].value,
      );
      assert.equal(
        indicator.value_cell,
        source.district_values[district.district_id].value_cell,
      );
      assert.equal(indicator.upValue, source.up_value);
      assert.equal(indicator.sourceLabel, source.source_label);
      assert.equal(indicator.worseWhen, source.worse_when);
      assert.equal(indicator.unit, source.unit);
      const benchmark = indiaPublication.benchmarks.find(
        ({ code }) => code === indicator.code,
      );
      assert.equal(indicator.indiaBenchmark?.value, benchmark?.value);
      assert.equal(indicator.indiaBenchmark?.period, benchmark?.period);
      assert.deepEqual(
        indicator.indiaBenchmark?.sourceCells,
        benchmark?.sources.map(({ cell }) => cell),
      );
    }
  }
  assert.throws(() => loadDistrictEquityIndicators("dist-unknown"), /Unknown/);
  assert.ok(
    loadEquityBottomTen().every(({ districts }) => districts.length === 10),
  );
});

test("theme display groups preserve and split the source parameters accurately", () => {
  assert.deepEqual(
    equityParameters.slice(0, 12).map(({ title }) => title),
    publication.parameters.slice(0, 12),
  );
  assert.deepEqual(
    equityParameters.map(({ displayTitle }) => displayTitle),
    [
      "Learning Levels",
      "Learning by Gender, Location and School Management",
      "Learning by Social Group",
      "Transition",
      "Dropout & Retention",
      "Gender Equity",
      "Equity for Scheduled Castes",
      "Equity for Minority Groups",
      "Equity for Children with Disabilities",
      "Infrastructure Priorities",
      "Digital Priorities",
      "Teacher Availability",
      "Access",
      "ECCE",
      "Poverty Indicators",
    ],
  );
  assert.deepEqual(
    equityParameters
      .slice(-3)
      .map(({ title, sourceParameter, indicatorCodes }) => ({
        title,
        sourceParameter,
        indicatorCodes,
      })),
    [
      {
        title: "Access",
        sourceParameter: "Access ECCE Poverty",
        indicatorCodes: ["A1", "A2", "A3"],
      },
      {
        title: "ECCE",
        sourceParameter: "Access ECCE Poverty",
        indicatorCodes: ["A4", "A5", "A6"],
      },
      {
        title: "Poverty Indicators",
        sourceParameter: "Access ECCE Poverty",
        indicatorCodes: ["A7"],
      },
    ],
  );
  for (const indicator of publication.indicators) {
    assert.equal(
      equityParameters.filter((parameter) =>
        equityParameterMatches(parameter, indicator),
      ).length,
      1,
      `Indicator ${indicator.code} must map to exactly one display group`,
    );
  }
});

test("aspirational status and profile counts join every canonical source district", () => {
  for (const district of registry.districts) {
    const profile = districtProfile(district.district_id);
    const source = districtPartition.observations.find(
      ({ district: name }) => name === district.source_label,
    );
    assert.equal(profile.aspirational, source.aspirational);
    assert.equal(profile.allManagement.total, source.allManagement.total);
    assert.equal(profile.stateGovernment.total, source.stateGovernment.total);
  }
  assert.equal(districtProfile("dist-bahraich").aspirational, true);
  assert.equal(districtProfile("dist-agra").aspirational, false);
  assert.throws(() => districtProfile("dist-unknown"), /Missing source/);
});

test("factsheet value formatting preserves missing markers, zero, signed gaps and ratios", () => {
  assert.equal(equitySourceValue(0, "percent"), "0%");
  assert.equal(equitySourceValue(-2.5, "percentage points"), "-2.5 pp");
  assert.equal(equitySourceValue(1.25, "ratio/index"), "1.25");
  for (const value of ["-", "NA", "na", "Not available", "*"]) {
    assert.equal(
      equitySourceValue(value, "percent"),
      `Not available (${value})`,
    );
  }
  assert.equal(equitySourceValue(null, "percent"), "Not available (blank)");
  assert.equal(equitySourceValue("", "percent"), "Not available (blank)");
});

test("planning maps retain all source values and reproduce the source bottom ten", () => {
  const planningIndicators = loadEquityPlanningIndicators();
  const indiaBenchmarked = planningIndicators.filter(
    ({ indiaBenchmark }) => indiaBenchmark !== undefined,
  );
  assert.equal(indiaBenchmarked.length, 61);
  for (const indicator of indiaBenchmarked) {
    const source = indiaPublication.benchmarks.find(
      ({ code }) => code === indicator.code,
    );
    assert.equal(indicator.indiaBenchmark.value, source.value);
    assert.equal(indicator.indiaBenchmark.period, source.period);
    assert.deepEqual(
      indicator.indiaBenchmark.sourceCells,
      source.sources.map(({ cell }) => cell),
    );
    assert.equal(indicator.upValue, source.up_value);
    assert.equal(indicator.unit, source.unit);
  }
  const byCode = new Map(
    planningIndicators.map((indicator) => [indicator.code, indicator]),
  );
  assert.equal(byCode.get("L2").indiaBenchmark.value, 60);
  assert.equal(byCode.get("T1").indiaBenchmark.period, "2025-26");
  assert.equal(byCode.get("G5").indiaBenchmark.value, 4);
  assert.equal(byCode.get("L10").indiaBenchmark.value, -10);
  assert.equal(byCode.get("S7").upValue, 0);
  assert.match(byCode.get("L7").indiaBenchmark.unitNote, /registry.*counts/);
  assert.equal(byCode.get("P1").indiaBenchmark, undefined);
  const names = new Map(
    registry.districts.map(({ district_id, canonical_label }) => [
      district_id,
      canonical_label,
    ]),
  );
  for (const [index, indicator] of planningIndicators.entries()) {
    const values = Object.entries(indicator.districtValues);
    assert.equal(values.length, 75);
    const rows = values.map(([district_id, value]) => {
      assert.equal(
        value,
        publication.indicators[index].district_values[district_id].value,
      );
      return { district_id, canonical_label: names.get(district_id), value };
    });
    const ranked = equityIndicatorMap(rows, indicator.worseWhen).bottomFifteen;
    assert.equal(ranked.length, 15);
    assert.deepEqual(
      ranked.slice(0, 10).map(({ district_id }) => district_id),
      indicator.districts.map(({ district_id }) => district_id),
    );
  }
});

test("benchmark pills label only UP and India values, including gaps and missing benchmarks", () => {
  for (const indicator of loadEquityPlanningIndicators()) {
    const html = renderToStaticMarkup(
      React.createElement(EquityBenchmarkPills, {
        indicator: { ...indicator, value: 999999 },
        compact: true,
      }),
    );
    const text = html
      .replace(/<\/p>/g, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    assert.equal(
      text,
      `UP ${equitySourceValue(indicator.upValue, indicator.unit)} INDIA ${
        indicator.indiaBenchmark
          ? equitySourceValue(indicator.indiaBenchmark.value, indicator.unit)
          : "Unavailable"
      }`,
      indicator.code,
    );
    assert.match(html, /class="equity-india-flag"/);
    assert.doesNotMatch(html, /999999|class="equity-focus-value"/);
  }
});

test("district evidence values are labelled and preserve source units and missing markers", () => {
  const indicator = loadEquityPlanningIndicators()[0];
  for (const [value, unit, expected] of [
    [0, "percent", "0%"],
    [-2.5, "percentage points", "-2.5 pp"],
    [1.25, "ratio/index", "1.25"],
    ["NA", "percent", "Not available (NA)"],
    [null, "percent", "Not available (blank)"],
  ]) {
    const html = renderToStaticMarkup(
      React.createElement(EquityBenchmarkPills, {
        indicator: { ...indicator, unit },
        compact: true,
        district: { name: "Agra", value },
      }),
    );
    assert.match(html, /title="Agra value"/);
    assert.ok(html.includes(`<strong>District</strong> ${expected}`));
    assert.match(html, /<strong>UP<\/strong>/);
    assert.match(html, /<strong>INDIA<\/strong>/);
  }
});

test("district parameter evidence retains checked memberships, directions and national benchmarks", () => {
  const indicators = loadEquityPlanningIndicators();
  const districtId = "dist-amroha";
  const groups = getDistrictBottomTenParameters(indicators, districtId);
  const expected = new Map();
  for (const indicator of indicators) {
    const index = indicator.districts.findIndex(
      ({ district_id }) => district_id === districtId,
    );
    if (index < 0) continue;
    const entries = expected.get(indicator.parameter) ?? [];
    entries.push({
      code: indicator.code,
      worseWhen: indicator.worseWhen,
      value: indicator.districts[index].value,
      upValue: indicator.upValue,
      indiaBenchmark: indicator.indiaBenchmark,
    });
    expected.set(indicator.parameter, entries);
  }

  assert.deepEqual(
    groups.map(({ parameter, indicators: entries }) => [
      parameter,
      entries.map(({ code, worseWhen, value, upValue, indiaBenchmark }) => ({
        code,
        worseWhen,
        value,
        upValue,
        indiaBenchmark,
      })),
    ]),
    Array.from(expected),
  );
  const noMembership = indicators.map((indicator) => ({
    ...indicator,
    districts: indicator.districts.filter(
      ({ district_id }) => district_id !== districtId,
    ),
  }));
  assert.equal(
    getDistrictBottomTenParameters(noMembership, districtId).length,
    0,
  );
  assert.throws(
    () => getDistrictBottomTenParameters(indicators, "dist-unknown"),
    /Unknown equity planning district/,
  );
});

test("frequency map counts every district membership across source lists", () => {
  const indicators = loadEquityPlanningIndicators();
  const counts = getDistrictBottomTenMembershipCounts(
    indicators,
    registry.districts,
  );
  const countsById = new Map(
    counts.map(({ district_id, value }) => [district_id, value]),
  );

  assert.equal(indicators.length, 120);
  assert.equal(counts.length, registry.districts.length);
  for (const { district_id } of registry.districts) {
    const expected = indicators.reduce(
      (total, indicator) =>
        total +
        Number(
          indicator.districts.some(
            ({ district_id: memberId }) => memberId === district_id,
          ),
        ),
      0,
    );
    assert.equal(countsById.get(district_id), expected);
  }
  assert.equal(
    counts.reduce((total, { value }) => total + value, 0),
    1200,
  );
});

test("map ranking and shades handle direction, ties, zeros and missing values", () => {
  const rows = [
    { district_id: "b", canonical_label: "B", value: 0 },
    { district_id: "a", canonical_label: "A", value: 0 },
    { district_id: "c", canonical_label: "C", value: -2 },
    { district_id: "d", canonical_label: "D", value: "NA" },
  ];
  const lower = equityIndicatorMap(rows, "Lower");
  assert.deepEqual(
    lower.bottomFifteen.map(({ district_id }) => district_id),
    ["c", "a", "b"],
  );
  assert.equal(lower.missing, 1);
  assert.equal(lower.colour(-2), equityIndicatorColours[2]);
  assert.equal(lower.colour(0), equityIndicatorColours[0]);
  assert.equal(lower.colour("NA"), null);
  const higher = equityIndicatorMap(rows, "Higher");
  assert.equal(higher.colour(-2), equityIndicatorColours[0]);
  assert.equal(higher.colour(0), equityIndicatorColours[2]);
  assert.deepEqual(lower.colours, [...higher.colours].reverse());
  assert.deepEqual(
    higher.bottomFifteen.map(({ district_id }) => district_id),
    ["a", "b", "c"],
  );
  const same = equityIndicatorMap(rows.slice(0, 2), "Lower");
  assert.equal(same.colour(0), equityIndicatorColours[1]);
  assert.equal(equityIndicatorMap([rows[3]], "Lower").minimum, null);
});

for (const worseWhen of ["Lower", "Higher"]) {
  test(`district ranking continues past 15 in ${worseWhen} direction and excludes missing values`, () => {
    const rows = Array.from({ length: 75 }, (_, index) => ({
      district_id: `district-${index}`,
      canonical_label: `District ${String(index).padStart(2, "0")}`,
      value: index === 73 ? "NA" : index === 74 ? null : Math.floor(index / 2),
    })).reverse();
    const indicator = {
      title: "Test indicator",
      sourceRow: 1,
      sourceSheet: "Test",
      sourceLabel: "Test source",
      worseWhen,
      unit: "percent",
    };
    const scale = equityIndicatorMap(rows, indicator.worseWhen);
    const html = renderToStaticMarkup(
      React.createElement(DistrictRankingTable, { rows, scale, indicator }),
    );
    const body = html.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
    const tableRows = [...body.matchAll(/<tr[^>]*>[\s\S]*?<\/tr>/g)].map(
      ([row]) => row,
    );
    assert.equal(tableRows.length, 75);
    for (const row of rows) assert.ok(body.includes(row.canonical_label));
    const expected = rows
      .filter(({ value }) => typeof value === "number")
      .sort(
        (a, b) =>
          (worseWhen === "Lower" ? a.value - b.value : b.value - a.value) ||
          a.canonical_label.localeCompare(b.canonical_label, "en"),
      );
    expected.forEach(({ canonical_label }, index) => {
      assert.ok(tableRows[index].includes(`<td>${index + 1}</td>`));
      assert.ok(tableRows[index].includes(canonical_label));
    });
    assert.equal((body.match(/aria-label="Not ranked"/g) ?? []).length, 2);
    assert.match(html, /<h3 id="district-ranking-title">Test indicator<\/h3>/);
    assert.doesNotMatch(html, /district-ranking-note|District ranking:/);
    assert.ok(body.includes("0%"));
    assert.match(tableRows[73], /Not available \(NA\)/);
    assert.match(tableRows[74], /Not available \(blank\)/);
  });
}

test("map uses three equal-width bands in either direction", () => {
  const rows = [0, 1, 2, 3].map((value) => ({
    district_id: String(value),
    canonical_label: String(value),
    value,
  }));
  const higher = equityIndicatorMap(rows, "Higher");
  const lower = equityIndicatorMap(rows, "Lower");
  assert.equal(equityIndicatorColours.length, 3);
  for (const [value, index] of [
    [0, 0],
    [0.999, 0],
    [1, 1],
    [1.999, 1],
    [2, 2],
    [3, 2],
  ]) {
    assert.equal(higher.colour(value), equityIndicatorColours[index]);
    assert.equal(lower.colour(value), equityIndicatorColours[2 - index]);
  }
});

test("frequency map uses the shared palette and fixed membership boundaries", () => {
  const rows = [0, 12, 13, 25, 26, 40].map((value) => ({
    district_id: String(value),
    canonical_label: String(value),
    value,
  }));
  const scale = equityFrequencyMap(rows);
  assert.deepEqual(
    rows.map(({ value }) => scale.colour(value)),
    [
      equityIndicatorColours[0],
      equityIndicatorColours[0],
      equityIndicatorColours[1],
      equityIndicatorColours[1],
      equityIndicatorColours[2],
      equityIndicatorColours[2],
    ],
  );
  assert.equal(scale.colour("NA"), null);
  assert.equal(scale.colour(-1), null);
  assert.equal(scale.colour(12.5), null);
  assert.equal(scale.colour(Number.NaN), null);
  assert.equal(
    equityFrequencyMap([rows[0]]).colour(0),
    equityIndicatorColours[0],
  );
  assert.equal(
    equityFrequencyMap([rows[4]]).colour(26),
    equityIndicatorColours[2],
  );

  const html = renderToStaticMarkup(
    React.createElement(MapLegend, {
      scale,
      bands: scale.bands,
      redEndLabel: "More frequent",
      redEndDescription: "Counts are memberships, not a severity score.",
    }),
  );
  for (const { label, colour } of scale.bands) {
    assert.match(html, new RegExp(`${colour}[^>]*>.*?${label}`));
  }
  assert.match(html, /More frequent/);
  assert.match(html, /Counts are memberships, not a severity score/);
});

test("matrix count bands share the map palette, including zero and equal counts", () => {
  const rows = [0, 3, 6, 9].map((value) => ({
    district_id: String(value),
    canonical_label: String(value),
    value,
  }));
  const scale = equityIndicatorMap(rows, "Higher");
  assert.deepEqual(
    rows.map(({ value }) => scale.colour(value)),
    [
      equityIndicatorColours[0],
      equityIndicatorColours[1],
      equityIndicatorColours[2],
      equityIndicatorColours[2],
    ],
  );
  assert.equal(
    equityIndicatorMap([rows[0]], "Higher").colour(0),
    equityIndicatorColours[1],
  );
});

test("every map shade gets text with at least 4.5:1 contrast", () => {
  const luminance = (hex) =>
    [1, 3, 5]
      .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  for (const shade of [
    ...equityIndicatorColours,
    ...districtMapColours,
    ...districtMapOrangeColours,
  ]) {
    const [darker, lighter] = [
      shade,
      isDarkShade(shade) ? "#ffffff" : "#0f1e33",
    ]
      .map(luminance)
      .sort((a, b) => a - b);
    assert.ok((lighter + 0.05) / (darker + 0.05) >= 4.5, shade);
  }
  assert.equal(isDarkShade("url(#no-data)"), false);
});

test("map legends place Poor at the red end and show missing data only when present", () => {
  const rows = [
    { district_id: "a", canonical_label: "A", value: 10 },
    { district_id: "b", canonical_label: "B", value: 20 },
  ];
  for (const direction of ["Lower", "Higher"]) {
    const scale = equityIndicatorMap(rows, direction);
    const html = renderToStaticMarkup(
      React.createElement(MapLegend, { scale }),
    );
    const band = html.match(/<div class="equity-map-scale">(.*?)<\/div>/)[1];
    assert.doesNotMatch(band, /Lower|Higher|10|20|%/);
    assert.equal(
      band.indexOf("Poor") < band.indexOf("equity-map-scale-swatches"),
      direction === "Lower",
    );
    assert.equal(
      band.indexOf(equityIndicatorColours[2]) <
        band.indexOf(equityIndicatorColours[0]),
      direction === "Lower",
    );
    assert.doesNotMatch(html, /No data/);
  }
  const missing = equityIndicatorMap(
    [...rows, { district_id: "c", canonical_label: "C", value: "NA" }],
    "Higher",
  );
  assert.match(
    renderToStaticMarkup(React.createElement(MapLegend, { scale: missing })),
    /No data \(1\)/,
  );
  const same = equityIndicatorMap([rows[0]], "Lower");
  const sameHtml = renderToStaticMarkup(
    React.createElement(MapLegend, { scale: same }),
  );
  assert.match(sameHtml, /All values equal/);
  assert.doesNotMatch(sameHtml, />Poor</);
  const allMissing = equityIndicatorMap(
    [{ district_id: "c", canonical_label: "C", value: "NA" }],
    "Higher",
  );
  const allMissingHtml = renderToStaticMarkup(
    React.createElement(MapLegend, { scale: allMissing }),
  );
  assert.match(allMissingHtml, /No data \(1\)/);
  assert.doesNotMatch(allMissingHtml, /equity-map-scale/);
});
