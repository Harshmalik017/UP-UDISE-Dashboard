import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const read = (file) =>
  fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const registry = JSON.parse(read("src/data/generated/district-registry.json"));
const publication = JSON.parse(
  read("src/data/generated/equity-bottom-ten.json"),
);
const districtPartition = JSON.parse(
  read("src/data/generated/partitions/school-profile/district/2025-26.json"),
);
const moduleUrl = (source) => {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  });
  return `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
};
const districtData = `const districts = ${JSON.stringify(registry.districts)};`;
const { loadDistrictEquityIndicators, loadEquityBottomTen } = await import(
  moduleUrl(
    read("src/lib/equity-bottom-ten.ts")
      .replace(
        'import publication from "@/data/generated/equity-bottom-ten.json";',
        `const publication = ${JSON.stringify(publication)};`,
      )
      .replace(
        'import { districts } from "@/lib/dashboard-data";',
        districtData,
      ),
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
const { equitySourceValue } = await import(
  moduleUrl(
    read("src/lib/equity-value.ts").replace(
      '"@/lib/catalogue"',
      JSON.stringify(catalogueUrl),
    ),
  )
);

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
    }
  }
  assert.throws(() => loadDistrictEquityIndicators("dist-unknown"), /Unknown/);
  assert.ok(
    loadEquityBottomTen().every(({ districts }) => districts.length === 10),
  );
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
